import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Index } from 'typeorm';
import { ProfileState, ProfileClass } from '../common/enums/profile-state.enum';

@Entity('profiles')
@Index(['iccid'], { unique: true })
@Index(['eid'])
@Index(['state'])
export class Profile {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  /** ICCID — Integrated Circuit Card Identifier (19-20 digits) */
  @Column({ length: 20, unique: true })
  iccid: string;

  /** EID — eUICC Identifier of the target device (32 hex chars) */
  @Column({ length: 32, nullable: true })
  eid: string;

  /** SM-DP+ server address */
  @Column({ length: 255 })
  smdpAddress: string;

  /** Matching ID / activation code from the order */
  @Column({ length: 128, nullable: true })
  matchingId: string;

  @Column({ type: 'enum', enum: ProfileState, default: ProfileState.AVAILABLE })
  state: ProfileState;

  @Column({ type: 'enum', enum: ProfileClass, default: ProfileClass.OPERATIONAL })
  profileClass: ProfileClass;

  @Column({ length: 128, nullable: true })
  serviceProviderName: string;

  @Column({ length: 128, nullable: true })
  profileName: string;

  /** MCC+MNC of the issuing operator */
  @Column({ length: 6, nullable: true })
  mccMnc: string;

  /** ISO country code (2 chars) */
  @Column({ length: 2, nullable: true })
  isoCountryCode: string;

  @Column({ default: false })
  allowedVoip: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
