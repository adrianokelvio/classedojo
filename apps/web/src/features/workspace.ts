type ScreenLike = {id:string;modulo:string;tela:string};
const normalize = (value:string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('pt-BR');
export function matchesScreen(screen:ScreenLike,query:string):boolean {
 const text=normalize(`${screen.id} ${screen.modulo} ${screen.tela}`);
 return normalize(query).trim().split(/\s+/).every(word=>text.includes(word));
}
export function routeId(hash:string):string|null {
 const value=hash.replace(/^#\/?/,'').toUpperCase();
 return /^(COM|ACC|SEG|PAG|FAM|PRO|ESC|ALU|JOG|ADM)-\d{3}$/.test(value)?value:null;
}
export function safeRecords(records:Record<string,string[]>):Record<string,string[]> {
 return Object.fromEntries(Object.entries(records).filter(([key,value])=>/^(PRO|ESC|ALU|JOG|ADM|FAM)-\d{3}$/.test(key)&&!/^FAM-00[0-9]$/.test(key)&&Array.isArray(value)).map(([key,value])=>[key,value.filter(v=>typeof v==='string').slice(0,50).map(v=>v.slice(0,10000))]));
}
export function screenKind(screen:ScreenLike):string {
 const text=normalize(`${screen.modulo} ${screen.tela}`);
 if(['ESC-001','PRO-002','FAM-001','ADM-001','ALU-008'].includes(screen.id)) return 'home';
 if(screen.id==='FAM-005')return 'notices';
 if(screen.id==='PRO-001') return 'contexts';
 if(screen.id==='PRO-006'||screen.id==='PRO-007'||screen.id==='ESC-028')return 'attendance';
 if(/conversa|mensagens|caixa de conversas/.test(text))return 'messages';
 if(/matricula|enturmacao|diretorio.*crianca|diretorio.*aluno|cadastro.*crianca|vinculos familiares/.test(text))return 'enrollment';
 if(/importa|previa.*lote|resultado.*lote/.test(text))return 'import';
 if(/portfol|evidencia|memoria/.test(text))return 'portfolio';
 if(/atividade|entrega|devolutiva/.test(text))return 'activities';
 if(/comunidade|publicacao|feed|mural/.test(text))return 'feed';
 if(/aviso|comunicado/.test(text))return 'notices';
 if(/agenda|calendario|evento/.test(text))return 'calendar';
 if(/rotina|reconhec|habito|registro coletivo/.test(text))return 'routine';
 if(/equipe|profission|substitui|co-professor/.test(text))return 'team';
 if(/turma|estrutura|ano letivo|virada/.test(text))return 'classes';
 if(/fatur|finance|fatura|plano|assinatura|contrato/.test(text))return 'billing';
 if(/relatorio|indicador|acompanhamento|metricas|adocao/.test(text))return 'reports';
 if(/politica|preferencia|configura|atendimento|notific|privacidade|seguranca|acesso/.test(text))return 'settings';
 return 'general';
}
