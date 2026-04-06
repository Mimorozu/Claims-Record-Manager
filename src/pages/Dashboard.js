import { useNavigate } from 'react-router-dom';
import { useClaims } from '../context/ClaimsContext';
import './Dashboard.css';

function DashboardPage() {
  const navigate = useNavigate(); // can send user to another page
  const {claims} = useClaims();

  // calculate stats from the claims data
  const totalClaims = claims.length; // total number of claims
  const openClaims = claims.filter(c => c.status === 'open').length; //total number of open claims
  const inReviewClaims = claims.filter(c => c.status === 'in-review').length; //total number of claims in review
  const resolvedClaims = claims.filter(c => c.status === 'resolved').length; //total number of resolved claims
  const totalValue = claims.reduce((sum, c) => sum + c.value, 0); // total value of claims

  // object containing 3 most recent claims from the data file
  const recentClaims = claims.slice(0, 3);

  return (
    <div className="dashboard">
{/* display for total claims */}
      <div className="stats-grid">
        <div className="stat-card">
          <p className="stat-label">Total Claims</p>
          <p className="stat-number">{totalClaims}</p>
        </div>
        {/* dislplay for open claims */}
        <div className="stat-card">
          <p className="stat-label">Open</p>
          <p className="stat-number open">{openClaims}</p>
        </div>
        {/* display for claims in review */}
        <div className="stat-card">
          <p className="stat-label">In Review</p>
          <p className="stat-number review">{inReviewClaims}</p>
        </div>
        {/* dislplay for resolved claims */}
        <div className="stat-card">
          <p className="stat-label">Resolved</p>
          <p className="stat-number resolved">{resolvedClaims}</p>
        </div>
        {/* display for total value in claims */}
        <div className="stat-card">
          <p className="stat-label">Total Value</p>
          <p className="stat-number">£{totalValue.toLocaleString()}</p>
        </div>
      </div>

      <div className="recent-claims">
        <div className="section-header">
          <h3>Recent Claims</h3>
          <button onClick={() => navigate('/claims')}>View all</button>
        </div>

        <div className="claims-table">
          <div className="table-header">
            <span>Reference</span>
            <span>Customer</span>
            <span>Product</span>
            <span>Status</span>
            <span>Value</span>
          </div>
          {/* loop through 'recentClaims' object and display details */}
          {recentClaims.map(claim => (
            <div
              key={claim.id}
              className="table-row"
              onClick={() => navigate(`/claims/${claim.id}`)} // send user to this specific claim using the ID
            >
              <span className="ref">{claim.reference}</span>
              <span>{claim.customerName}</span>
              <span className="muted">{claim.product}</span>
              <span>
                <span className={`badge ${claim.status}`}>
                  {claim.status}
                </span>
              </span>
              <span>£{claim.value.toLocaleString()}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

export default DashboardPage;