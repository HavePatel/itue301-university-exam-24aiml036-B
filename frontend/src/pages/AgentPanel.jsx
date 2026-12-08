export default function AgentPanel() {
  return (
    <div className="ap-page">
      <h1 className="ap-heading">Agent Dashboard</h1>
      <span className="sp-badge-agent">Delivery Agent</span>
      <p className="ap-desc">
        Manage and update delivery statuses for parcels assigned to you.
      </p>
      <div className="sp-card ap-placeholder">
        <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>📋</div>
        <div>Status update tools coming soon.</div>
      </div>
    </div>
  );
}
