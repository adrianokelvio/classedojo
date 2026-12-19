import type {ChildAction,ChildWorldState} from './child';
export type Role = 'family' | 'teacher' | 'student' | 'school' | 'platform';
export type Attendance = 'present' | 'absent' | 'late' | 'early';
export type SubscriptionStatus = 'pending'|'trialing'|'active'|'past_due'|'grace'|'cancel_at_period_end'|'canceled'|'expired'|'refunded';
export interface ScreenSpec {
  id: string; papel: string; superficie: string; modulo: string; tela: string;
  objetivo: string; entrada: string; acao_principal: string; componentes_campos: string;
  regras_permissoes: string; estados_excecoes: string; saida: string;
  prioridade: string; dependencias: string; criterio_aceite: string;
}
export interface Student { id: string; name: string; initials: string; color: string; className: string; family: string; }
export interface Post { id: string; author: string; kind: string; title: string; body: string; time: string; liked: boolean; }
export interface Message { id: string; body: string; direction: 'incoming' | 'outgoing'; time: string; }
export interface Activity { id: string; title: string; description: string; due: string; format: string; status: 'pending' | 'submitted' | 'approved'; }
export interface DemoState {
  childWorld: ChildWorldState;
  students: Student[]; attendance: Record<string, Attendance>; posts: Post[];
  messages: Message[]; activities: Activity[]; coins: number; xp: number;
  completedRuns: string[]; readNoticeIds: string[]; notificationEnabled: boolean;
  /** Campo legado da demonstração; não determina os acessos da família. */
  subscription: 'free' | 'school' | 'family';
  schoolSubscription: SubscriptionStatus; familySubscription: SubscriptionStatus|'free';
  eventResponses: Record<string,'yes'|'no'|'maybe'>;
  records: Record<string, string[]>;
}
export type DemoAction =
  | {type:'child';action:ChildAction}
  | {type: 'attendance'; studentId: string; status: Attendance}
  | {type: 'attendance-all'; status: Attendance}
  | {type: 'post'; title: string; body: string}
  | {type: 'like'; id: string}
  | {type: 'message'; body: string}
  | {type: 'activity'; title: string; description: string; format?:string; due?:string}
  | {type: 'submit-activity'; id: string}
  | {type: 'approve-activity'; id: string}
  | {type: 'game-complete'; runId: string; score: number}
  | {type: 'read-notice'; id: string}
  | {type: 'notifications'; enabled: boolean}
  | {type: 'subscription'; plan: DemoState['subscription']}
  | {type: 'school-subscription'; status:SubscriptionStatus}
  | {type: 'family-subscription'; status:SubscriptionStatus|'free'}
  | {type: 'event-response';eventId:string;response:'yes'|'no'|'maybe'}
  | {type: 'record'; screenId: string; value: string}
  | {type:'replace-record';screenId:string;value:string}
  | {type: 'reset'};
