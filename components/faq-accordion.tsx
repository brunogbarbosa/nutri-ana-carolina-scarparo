"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import styles from "./faq-section.module.css";

const questions = [
  {
    question: "Como faço para agendar?",
    answer:
      "Chame a Ana pelo WhatsApp no botão desta página, conte seu objetivo e combine o horário. O atendimento é presencial em Londrina (PR) ou online.",
  },
  {
    question: "Quais são os focos da Ana?",
    answer:
      "Saúde da mulher, obesidade e emagrecimento — com estratégias para resultados que vão além da balança.",
  },
  {
    question: "O atendimento é presencial ou online?",
    answer:
      "Os dois: presencial em Londrina (PR) e online. Valores e horários são informados pela Ana no retorno pelo WhatsApp ou pelo Instagram.",
  },
  {
    question: "Onde encontro a Ana no Instagram?",
    answer:
      <>O perfil é <a href={site.instagram} target="_blank" rel="noopener noreferrer">{site.instagramHandle}</a>.</>,
  },
];

export function FAQAccordion() {
  const [active, setActive] = useState<number | null>(1);

  return (
    <div className={styles.list} data-reveal>
      {questions.map((item, index) => {
        const expanded = active === index;

        return (
          <div className={styles.item} key={item.question}>
            <h3>
              <button
                className={styles.question}
                type="button"
                id={`faq-button-${index}`}
                aria-expanded={expanded}
                aria-controls={`faq-answer-${index}`}
                onClick={() => setActive(current => current === index ? null : index)}
              >
                <span>{item.question}</span>
                <span className={styles.plus} aria-hidden="true" />
              </button>
            </h3>
            <div
              className={styles.answer}
              id={`faq-answer-${index}`}
              role="region"
              aria-labelledby={`faq-button-${index}`}
              aria-hidden={!expanded}
              inert={!expanded}
              data-open={expanded}
            >
              <div className={styles.answerClip}>
                <p>{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
