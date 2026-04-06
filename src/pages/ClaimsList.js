import { useState } from 'react'; // import usestate
import { useNavigate } from 'react-router-dom'; // codified page nav
import './ClaimsList.css'; 
import { useClaims } from '../context/ClaimsContext';

function ClaimsList() {
  // function to send user to another page 
  const navigate = useNavigate();
  const { claims } = useClaims();

  //objects to store 'search' and 'status Filter'
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // filter claims based on text search and status dropdown
  const filteredClaims = claims.filter(claim => { //loops through claims fake data

    const matchesSearch =
      claim.customerName.toLowerCase().includes(search.toLowerCase()) ||
      claim.reference.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === 'all' || claim.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="claims-page"> {/* outermost wrapper */}

      <div className="claims-toolbar">
        {/* text search bar */}
        <input
          type="text"
          placeholder="Search by name or reference..."
          value={search}
          onChange={(e) => setSearch(e.target.value)} // changes the value with each key stroke
          className="search-input"
        />
        {/* drop down selection to search by claim status */}
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)} // changes the value with each key stroke
          className="status-select"
        >
          <option value="all">All Statuses</option>
          <option value="open">Open</option>
          <option value="in-review">In Review</option>
          <option value="resolved">Resolved</option>
        </select>

        <button
          className="new-claim-btn"
          onClick={() => navigate('/claims/new')}
        >
          + New Claim
        </button>
      </div>

      <div className="claims-table-wrapper">
        <div className="table-header">
          <span>Reference</span>
          <span>Customer</span>
          <span>Fabricator</span>
          <span>Issue</span>
          <span>Priority</span>
          <span>Status</span>
          <span>Value</span>
        </div>

        {/* a ternary operator */}
        {filteredClaims.length === 0 ? (
          <div className="no-results">No claims match your search.</div>
        ) : (
          filteredClaims.map(claim => (
            <div
              key={claim.id}
              className="table-row"
              onClick={() => navigate(`/claims/${claim.id}`)}
            >
              <span className="ref">{claim.reference}</span>
              <span>{claim.customerName}</span>
              <span className="muted">{claim.worktopFabricator}</span>
              <span className="muted">{claim.issue}</span>
              <span>
                <span className={`priority ${claim.priority}`}>
                  {claim.priority}
                </span>
              </span>
              <span>
                <span className={`badge ${claim.status}`}>
                  {claim.status}
                </span>
              </span>
              <span>£{claim.value.toLocaleString()}</span>
            </div>
          ))
        )}
      </div>

    </div>
  );
}

export default ClaimsList;