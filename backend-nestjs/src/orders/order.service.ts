import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from './order.entity';
import { Kafka } from 'kafkajs';

@Injectable()
export class OrderService {
  private kafka: Kafka;

  constructor(@InjectRepository(Order) private repo: Repository<Order>) {
    this.kafka = new Kafka({ brokers: [process.env.KAFKA_BROKER || 'localhost:9092'] });
  }

  async createOrder(userId: string, amount: number) {
    const order = this.repo.create({ user_id: userId, amount });
    await this.repo.save(order);

    try {
      const producer = this.kafka.producer();
      await producer.connect();
      await producer.send({
        topic: process.env.KAFKA_TOPIC || 'orders',
        messages: [
          { value: JSON.stringify({ order_id: order.order_id, timestamp: Date.now() }) },
        ],
      });
      await producer.disconnect();
    } catch (err) {
      console.error("Kafka error:", err.message);
    }

    return order;
  }

  async getOrders(userId: string) {
    return this.repo.find({ where: { user_id: userId }, order: { created_at: 'DESC' } });
  }

  async getOrderById(id: number) {
    const order = await this.repo.findOne({ where: { order_id: id } });
    if (!order) throw new NotFoundException('Order not found');
    return order;
  }
}
