import { useEffect } from 'react';
import { useConsent, openCookieSettings, rejectOptional } from '../lib/consent';
import { LINKS } from '../links';

/* Página /cookies — Política de Cookies. Estilos em styles/cookies.css */
export default function CookiePolicy() {
  const { consent } = useConsent();

  useEffect(() => {
    document.title = 'Política de Cookies — Crisoverde Digital';
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', 'Entenda quais cookies e estatísticas o site Crisoverde Digital utiliza e gerencie suas preferências.');
    document.body.classList.add('cookie-policy-page');
    window.scrollTo(0, 0);
    return () => document.body.classList.remove('cookie-policy-page');
  }, []);

  const status = !consent
    ? 'Você ainda não fez uma escolha. Estatísticas opcionais estão desativadas.'
    : consent.analytics
      ? 'Sua escolha atual: estatísticas de visita autorizadas.'
      : 'Sua escolha atual: estatísticas de visita desativadas.';

  return (
    <>
      <header className="cookie-policy-header"><a href="/">← Voltar ao Crisoverde Digital</a></header>
      <main className="cookie-policy">
        <p className="eyebrow">Privacidade e transparência</p>
        <h1>Política de Cookies</h1>
        <p className="updated">Última atualização: 29 de novembro de 2026</p>
        <p className="intro">Esta política explica como o site Crisoverde Digital usa cookies e estatísticas de navegação, quais escolhas você pode fazer e como mudar sua autorização.</p>

        <div className="policy-card">
          <p><strong>Em resumo:</strong> usamos um cookie próprio para lembrar sua escolha de privacidade. Estatísticas de visita são opcionais, ficam desativadas até você autorizar e são enviadas ao Vercel Web Analytics somente após essa escolha.</p>
        </div>

        <h2>O que são cookies?</h2>
        <p>Cookies são pequenos registros gravados pelo navegador. Tecnologias semelhantes, como o armazenamento de sessão do navegador, também podem guardar informações localmente.</p>

        <h2>O que este site armazena</h2>
        <ul>
          <li><strong>Preferência de cookies (necessário):</strong> o cookie <code>cv_cookie_consent</code> registra se você autorizou estatísticas, a versão desta política e a data da escolha. Ele fica no seu navegador por até 180 dias. Sem ele, o site volta a perguntar sua preferência.</li>
          <li><strong>Abertura do site (necessário para a experiência):</strong> o recurso de abertura usa <code>sessionStorage</code> para não repetir a animação durante a mesma sessão do navegador. Esse registro não é enviado ao Crisoverde Digital.</li>
          <li><strong>Estatísticas de visita (opcionais):</strong> somente após autorização, o site carrega o Vercel Web Analytics. A ferramenta não usa cookies próprios; a documentação do Vercel informa que ela processa eventos de página, endereço da página, origem da visita, região aproximada e dados de navegador, sistema e tipo de dispositivo para estatísticas agregadas. A identificação temporária é descartada após 24 horas. Consulte a <a href="https://vercel.com/docs/analytics/privacy-policy" target="_blank" rel="noopener noreferrer">documentação de privacidade do Vercel Analytics</a>.</li>
        </ul>

        <h2>Como sua escolha funciona</h2>
        <p>Ao entrar no site, estatísticas opcionais ficam desligadas. Você pode aceitar todas, rejeitar as opcionais ou abrir “Personalizar” para escolher. A opção necessária não pode ser desligada porque guarda sua decisão. Nenhuma opção é marcada previamente.</p>

        <h2>Como mudar ou retirar sua autorização</h2>
        <p>Use o botão abaixo ou o link “Preferências de cookies” no rodapé do site para alterar sua escolha gratuitamente. Ao retirar a autorização, o site para de carregar o script de estatísticas nas próximas páginas. Você também pode apagar o cookie nas configurações do navegador.</p>
        <p className="policy-status" role="status" aria-live="polite">{status}</p>
        <div className="policy-actions">
          <button type="button" onClick={openCookieSettings}>Gerenciar preferências</button>
          <button type="button" className="secondary" onClick={rejectOptional}>Rejeitar estatísticas</button>
        </div>

        <h2>Informações importantes</h2>
        <p>O site não possui backend próprio nem formulário de cadastro. O registro da preferência fica apenas no seu navegador; quando você autoriza estatísticas, os eventos agregados são processados pela Vercel, serviço de hospedagem e análise. A ativação do painel de estatísticas depende de o recurso Web Analytics estar habilitado no projeto Vercel.</p>
        <p>Para exibir as fontes tipográficas, o site também solicita arquivos ao Google Fonts. Essa solicitação técnica ocorre para entregar a página e pode transmitir dados de conexão, como o endereço IP, ao Google; ela não é usada aqui como cookie de análise. Consulte a <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Política de Privacidade do Google</a>. Como em qualquer hospedagem, a Vercel também pode processar registros técnicos necessários para entregar e proteger o site.</p>
        <p>Links para sites externos, como redes sociais, seguem as políticas dos respectivos serviços quando você decide acessá-los. Esta página trata de cookies e estatísticas deste site; ela não substitui um aviso de privacidade completo sobre outros tratamentos de dados.</p>
        <p>Dúvidas sobre esta política: <a href={LINKS.instagram} target="_blank" rel="noopener noreferrer">fale com o Crisoverde pelo Instagram</a>.</p>
      </main>
    </>
  );
}
