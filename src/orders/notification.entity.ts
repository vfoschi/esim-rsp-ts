import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, Index } from 'typeorm';
import { NotificationEvent } from '../common/enums/profile-state.enum';

/**
 * Stores SGP.22 notifications (ES2+/ES9+ callbacks) for audit and retry.
 */
@Entity('notifications')
@Index(['iccid'])
@Index(['processed'])
export class Notification {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 20 })
  iccid: string;

  /** Sequence number from eUICC notification list */
  @Column({ type: 'int' })
  seqNumber: number;

  @Column({ type: 'enum', enum: NotificationEvent })
  event: NotificationEvent;

  /** Address of the notification receiver (SM-DP+) */
  @Column({ length: 255 })
  notificationAddress: string;

  @Column({ default: false })
  processed: boolean;

  @Column({ type: 'int', default: 0 })
  retryCount: number;

  @Column({ type: 'text', nullable: true })
  rawPayload: string;

  @CreateDateColumn()
  receivedAt: Date;
}
