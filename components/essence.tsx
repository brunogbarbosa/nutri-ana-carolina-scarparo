import { ArrowUpRight, LeafIcon, MotionIcon } from "./icons";
import styles from "./essence.module.css";

const focuses = [
  { title: "Saúde da mulher", detail: "Cuidado nutricional pensado para a mulher, com escuta e estratégias que cabem na vida real — sem terrorismo alimentar.", Icon: LeafIcon },
  { title: "Obesidade e emagrecimento", detail: "Acompanhamento para quem busca emagrecer com constância: o básico bem feito, organização e um caminho possível dentro da sua rotina.", Icon: MotionIcon },
  { title: "Além da balança", detail: "Resultados que vão além do número na balança: hábitos, relação com a comida e saúde construídos passo a passo.", Icon: LeafIcon },
];

export function Essence() {
  return (
    <section className={styles.section} id="filosofia" tabIndex={-1} aria-labelledby="essence-heading">
      <div className="section-kicker" data-reveal><span>01 / A ESSÊNCIA</span></div>
      <div className={styles.content}>
        <div className={styles.intro}>
          <span className={styles.symbol} data-reveal><LeafIcon /></span>
          <h2 id="essence-heading" data-reveal="up">Além da<br /><em>balança.</em></h2>
          <p className={styles.note} data-reveal>Cuidar da alimentação não precisa ser sofrimento nem mudança radical de uma vez. É construir, com constância, estratégias leves e possíveis — do seu jeito, na sua rotina real.</p>
        </div>
        <div className={styles.details}>
          <p className={styles.lead} data-reveal>Focos do atendimento</p>
          {focuses.map(({ title, detail, Icon }) => (
            <div className={styles.focus} data-reveal key={title}>
              <span className={styles.icon}><Icon /></span>
              <div><h3>{title}</h3><p>{detail}</p></div>
            </div>
          ))}
          <a className="text-link" href="#como-funciona" data-reveal>Veja como agendar <ArrowUpRight /></a>
        </div>
      </div>
    </section>
  );
}
