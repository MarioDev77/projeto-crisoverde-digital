import { useEffect, useRef, useState } from 'react';

/* Elemento que aparece (fade + subida) quando entra na tela.
   Substitui o IntersectionObserver global do antigo main.js: cada Reveal observa a si mesmo.
   `as` define a tag (div por padrão); demais props vão direto para o elemento. */
export default function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={`${className} reveal${visible ? ' visible' : ''}`.trim()} {...rest}>
      {children}
    </Tag>
  );
}
