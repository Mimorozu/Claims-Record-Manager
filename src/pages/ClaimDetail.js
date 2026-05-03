
import { useParams, useNavigate } from 'react-router-dom';
import { useClaims } from '../context/ClaimsContext';
import './ClaimDetail.css';
import { useState } from 'react';

function ClaimDetailPage() {

  const { id } = useParams();
  const navigate = useNavigate();
  const { claims, addNote } = useClaims();
  const [noteText, setNoteText] = useState('');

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

  function handleAddNote() {
    // don't submit if empty
    if (!noteText.trim()) return;

    addNote(claim.id, noteText);

    // clear the input after submitting
    setNoteText('');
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
      <div className="notes-section">
  <h3>Activity Log</h3>

  <div className="notes-list">
    {claim.notes && claim.notes.length === 0 ? (
      <p className="no-notes">No notes yet.</p>
    ) : (
      claim.notes && claim.notes.map(note => (
        <div key={note.id} className="note-item">
          <div className="note-header">
            <span className="note-author">{note.author}</span>
            <span className="note-timestamp">
              {new Date(note.timestamp).toLocaleString('en-GB', {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </span>
          </div>
          <p className="note-text">{note.text}</p>
        </div>
      ))
    )}
  </div>

  <div className="note-input">
    <textarea
      value={noteText}
      onChange={(e) => setNoteText(e.target.value)}
      placeholder="Add a note..."
      rows={3}
    />
    <button className="add-note-btn" onClick={handleAddNote}>
      Add Note
    </button>
  </div>

</div>
    </div>
  );
}

export default ClaimDetailPage;