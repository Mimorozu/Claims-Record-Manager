
import { useParams, useNavigate } from 'react-router-dom';
import { useClaims } from '../context/ClaimsContext';
import './ClaimDetail.css';

function ClaimDetailPage() {

  const { id } = useParams();
  const navigate = useNavigate();
  const { claims } = useClaims();

  // find the claim that matches the URL id
  const claim = claims.find(c => c.id === parseInt(id));

  // if no claim found, show a message
  if (!claim) {
    return (
      <div className="not-found">
        <h2>Claim not found</h2>
        <button onClick={() => navigate('/claims')}>Back to claims</button>
      </div>
    );
  }

  return (
    <div className="claim-detail">

      <div className="detail-toolbar">
        <button className="back-btn" onClick={() => navigate('/claims')}>
          ← Back to claims
        </button>
        <div className="detail-actions">

          <div className="detail-actions">
            <span className={`badge ${claim.status}`}>{claim.status}</span>
            <span className={`priority ${claim.priority}`}>{claim.priority}</span>
            <button
              className="edit-btn"
              onClick={() => navigate(`/claims/${claim.id}/edit`)}
            >
              Edit Claim
            </button>
          </div>
        </div>


      </div>

      <div className="detail-grid">

        <div className="detail-card">
          <h3>Claim Information</h3>
          <div className="detail-rows">
            <div className="detail-row">
              <span className="detail-label">Reference</span>
              <span className="detail-value">{claim.reference}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Issue</span>
              <span className="detail-value">{claim.issue}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Value</span>
              <span className="detail-value">£{claim.value.toLocaleString()}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Date Created</span>
              <span className="detail-value">{claim.dateCreated}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Last Updated</span>
              <span className="detail-value">{claim.dateUpdated}</span>
            </div>
          </div>
        </div>

        <div className="detail-card">
          <h3>Customer Details</h3>
          <div className="detail-rows">
            <div className="detail-row">
              <span className="detail-label">Name</span>
              <span className="detail-value">{claim.customerName}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Address</span>
              <span className="detail-value">{claim.customerAddress}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Email</span>
              <span className="detail-value">{claim.customerEmail}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Phone</span>
              <span className="detail-value">{claim.customerPhone}</span>
            </div>
          </div>
        </div>

        <div className="detail-card">
          <h3>Fabricator Details</h3>
          <div className="detail-rows">
            <div className="detail-row">
              <span className="detail-label">Company</span>
              <span className="detail-value">{claim.worktopFabricator}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Contact</span>
              <span className="detail-value">{claim.worktopFabricatorContact}</span>
            </div>
          </div>
        </div>

        <div className="detail-card">
          <h3>Wholesaler Details</h3>
          <div className="detail-rows">
            <div className="detail-row">
              <span className="detail-label">Company</span>
              <span className="detail-value">{claim.worktopWholesalerName}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Contact</span>
              <span className="detail-value">{claim.worktopsWholesalerContact}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default ClaimDetailPage;