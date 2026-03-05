import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Index, ManyToOne, JoinColumn } from 'typeorm';
import { OrderStatus } from '../common/enums/profile-state.enum';
import { Profile } from '../profiles/profile.entity';

@Entity('orders')
@Index(['eid'])
@Index(['status'])
export class Order {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  /** EID of the target eUICC */
  @Column({ length: 32 })
  eid: string;

  /** ICCID assigned from SM-DP+ */
  @Column({ length: 20, nullable: true })
  iccid: string;

  @ManyToOne(() => Profile, { nullable: true, eager: true })
  @JoinColumn({ name: 'profile_id' })
  profile: Profile;

  @Column({ type: 'enum', enum: OrderStatus, default: OrderStatus.RELEASED })
  status: OrderStatus;

  /** Transaction ID from SGP.22 ES9+ flow */
  @Column({ length: 64, nullable: true })
  transactionId: string;

  /** Operator / requester reference */
  @Column({ length: 128, nullable: true })
  requester: string;

  /** Error description if status = ERROR */
  @Column({ type: 'text', nullable: true })
  errorReason: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
