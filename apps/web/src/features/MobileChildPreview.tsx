import {ArrowRight,Palette,PawPrint,Puzzle} from 'lucide-react';
import {useWorkspace} from './context';
export function MobileChildPreview(){
 const {screen}=useWorkspace();
 const mobileBase=import.meta.env.PROD?'/mobile':'http://localhost:8081';
 return <section className="panel child-mobile-preview"><div><span className="eyebrow">MEU MUNDO CLASSOSS</span><h1>{screen.tela}</h1><p>Um companheiro do seu jeito, brincadeiras para descobrir e um ateliê cheio de possibilidades.</p><div className="child-preview-features"><span><PawPrint size={18}/> Quatro companheiros</span><span><Puzzle size={18}/> Seis brincadeiras</span><span><Palette size={18}/> Cores e criações</span></div><a className="child-mobile-open" href={`${mobileBase}/${screen.id}`} target="_blank" rel="noreferrer">Abrir meu mundo <ArrowRight size={18}/></a><small>As escolhas e criações ficam guardadas no aparelho em que você brincar.</small></div><div className="child-mobile-scene"><img src="/pets/capybara.png" alt="Capi, a capivara com kimono branco e faixa na cintura"/><span>Juntos, a gente descobre 🌱</span></div></section>;
}
