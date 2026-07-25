/* ==========================================================================
   AURA Family Support Center Component
   ========================================================================== */

export function renderFamilyView(container) {
  container.innerHTML = `
    <div class="glass-card highlight">
      <span class="badge badge-primary">Family Systems</span>
      <h2 style="font-size: 1.6rem; margin-top: 0.25rem;">Family Support Center</h2>
      <p>Addiction is a family disease, and recovery is a family journey. Learn healthy boundary frameworks and conflict resolution protocols.</p>
    </div>

    <div class="glass-card">
      <h3>🛡️ Healthy Boundary Setting Framework</h3>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1rem; margin-top: 1rem;">
        <div style="background: rgba(255,255,255,0.03); border: 1px solid var(--border-glass); padding: 1.25rem; border-radius: var(--radius-md);">
          <h4 style="color: var(--primary);">1. Clear Consequences</h4>
          <p style="font-size: 0.9rem; margin-top: 0.5rem;">Boundaries are not punishments; they are limits you set for your own well-being. State clearly what you will and will not tolerate.</p>
        </div>

        <div style="background: rgba(255,255,255,0.03); border: 1px solid var(--border-glass); padding: 1.25rem; border-radius: var(--radius-md);">
          <h4 style="color: var(--secondary);">2. Avoid Enabling</h4>
          <p style="font-size: 0.9rem; margin-top: 0.5rem;">Enabling means protecting your loved one from the natural consequences of their addiction (e.g. paying debts, making excuses).</p>
        </div>
      </div>
    </div>
  `;
}
