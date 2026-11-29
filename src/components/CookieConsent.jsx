import { useEffect, useRef, useState } from 'react';
import {
  useConsent, acceptAll, rejectOptional, saveConsent, closeCookieSettings, openCookieSettings,
} from '../lib/consent';

/* Banner de cookies + janela "Personalizar".
   - Banner aparece enquanto não houver escolha válida.
   - A janela de preferências reabre a qualquer momento (rodapé / página da política). */
export default function CookieConsent() {
  const { consent, settingsOpen } = useConsent();
  const dialogRef = useRef(null);
  const [analytics, setAnalytics] = useState(false);

  /* Abre/fecha o <dialog> nativo conforme o estado e parte sempre da escolha atual */
  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (settingsOpen && !dlg.open) {
      setAnalytics(!!consent?.analytics);
      dlg.showModal();
    } else if (!settingsOpen && dlg.open) {
      dlg.close();
    }
  }, [settingsOpen, consent]);

  return (
    <>
      {!consent && !settingsOpen && (
        <section className="cookie-banner" role="region" aria-label="Preferências de cookies">
          <div className="cookie-banner-copy">
            <strong>Suas escolhas de privacidade</strong>
            <p>
              Usamos um cookie necessário para guardar sua escolha. Com sua autorização, ativamos
              estatísticas agregadas de visita via Vercel Analytics.{' '}
              <a href="/cookies">Leia a Política de Cookies</a>.
            </p>
          </div>
          <div className="cookie-banner-actions">
            <button type="button" className="cookie-button cookie-button-muted" onClick={rejectOptional}>
              Rejeitar opcionais
            </button>
            <button type="button" className="cookie-button cookie-button-outline" onClick={openCookieSettings}>
              Personalizar
            </button>
            <button type="button" className="cookie-button cookie-button-primary" onClick={acceptAll}>
              Aceitar todos
            </button>
          </div>
        </section>
      )}

      <dialog
        ref={dialogRef}
        className="cookie-dialog"
        aria-labelledby="cookieDialogTitle"
        onClose={closeCookieSettings}
        onClick={(e) => { if (e.target === dialogRef.current) closeCookieSettings(); }}
      >
        <div className="cookie-dialog-inner">
          <button type="button" className="cookie-dialog-close" aria-label="Fechar preferências" onClick={closeCookieSettings}>
            ×
          </button>
          <p className="cookie-dialog-eyebrow">Privacidade</p>
          <h2 id="cookieDialogTitle">Preferências de cookies</h2>
          <p>Escolha se autoriza estatísticas de navegação. Você pode mudar de ideia a qualquer momento pelo rodapé.</p>

          <div className="cookie-choice">
            <div>
              <strong>Necessários</strong>
              <p>Guardam sua decisão e mantêm o site funcionando. Sempre ativos.</p>
            </div>
            <span className="cookie-always">Sempre ativos</span>
          </div>

          <label className="cookie-choice" htmlFor="cookieAnalytics">
            <span>
              <strong>Estatísticas de visita</strong>
              <p>Contagem agregada de visitas, páginas, origem, região aproximada e dispositivo, via Vercel Analytics.</p>
            </span>
            <input
              id="cookieAnalytics"
              type="checkbox"
              name="analytics"
              checked={analytics}
              onChange={(e) => setAnalytics(e.target.checked)}
            />
          </label>

          <p className="cookie-dialog-note">
            As estatísticas não usam cookies próprios. Sua autorização fica registrada neste navegador.
          </p>

          <div className="cookie-dialog-actions">
            <button type="button" className="cookie-button cookie-button-muted" onClick={() => saveConsent(false)}>
              Apenas necessários
            </button>
            <button type="button" className="cookie-button cookie-button-primary" onClick={() => saveConsent(analytics)}>
              Salvar preferências
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
