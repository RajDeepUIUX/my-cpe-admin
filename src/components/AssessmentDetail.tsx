import './AssessmentDetail.css';

interface AssessmentDetailProps {
  assessment: any;
  fromScreen: string;
  onNavigate: (screen: string) => void;
}

const getUserType = (email: string) => email.toLowerCase().endsWith('@my-cpe.com') ? 'Internal' : 'External';

// Pool of 15 mock entries — deterministically sliced per assessment
const detailPool = [
  { name: 'test new',       email: 'test0906@my-cpe.com',          score: null,  assignedOn: 'Apr 03, 2026', status: 'Pending',               completedOn: null,          verdict: null,            flags: null },
  { name: 'D F',            email: 'ketanshah896@yopmail.com',      score: null,  assignedOn: 'Mar 19, 2026', status: 'Pending',               completedOn: null,          verdict: null,            flags: null },
  { name: 'D F',            email: 'ketanshah89@yopmail.com',       score: '0%',  assignedOn: 'Mar 19, 2026', status: 'Completed',             completedOn: 'Mar 19, 2026', verdict: 'Need to review', flags: 0 },
  { name: 'Thomas Anderson',email: 'thomas.anderson@my-cpe.com',    score: '78%', assignedOn: 'Mar 15, 2026', status: 'Completed',             completedOn: 'Mar 20, 2026', verdict: 'Cleared',        flags: 0 },
  { name: 'Sarah Johnson',  email: 'sarah.johnson@my-cpe.com',      score: '85%', assignedOn: 'Mar 10, 2026', status: 'Completed',             completedOn: 'Mar 12, 2026', verdict: 'Cleared',        flags: 1 },
  { name: 'Robert Williams',email: 'robert.w@my-cpe.com',           score: null,  assignedOn: 'Mar 25, 2026', status: 'Lapsed - Not Attempted', completedOn: null,          verdict: null,            flags: null },
  { name: 'Priya Patel',   email: 'priya.patel@my-cpe.com',        score: '92%', assignedOn: 'Feb 28, 2026', status: 'Completed',             completedOn: 'Mar 01, 2026', verdict: 'Cleared',        flags: 0 },
  { name: 'Michael Brown', email: 'michael.brown@external-corp.com',score: '65%', assignedOn: 'Mar 05, 2026', status: 'Completed',             completedOn: 'Mar 08, 2026', verdict: 'Need to review', flags: 2 },
  { name: 'Jessica Lee',   email: 'jessica.lee@gmail.com',          score: null,  assignedOn: 'Apr 01, 2026', status: 'Pending',               completedOn: null,          verdict: null,            flags: null },
  { name: 'David Kim',     email: 'david.kim@my-cpe.com',           score: '88%', assignedOn: 'Feb 20, 2026', status: 'Completed',             completedOn: 'Feb 22, 2026', verdict: 'Cleared',        flags: 0 },
  { name: 'Emily Chen',    email: 'emily.chen@my-cpe.com',          score: '71%', assignedOn: 'Mar 01, 2026', status: 'Completed',             completedOn: 'Mar 05, 2026', verdict: 'Need to review', flags: 1 },
  { name: 'Alex Turner',   email: 'alex.t@techfirm.com',            score: null,  assignedOn: 'Mar 28, 2026', status: 'Pending',               completedOn: null,          verdict: null,            flags: null },
  { name: 'Sophia Martinez',email: 'sophia.m@my-cpe.com',           score: '95%', assignedOn: 'Feb 15, 2026', status: 'Completed',             completedOn: 'Feb 18, 2026', verdict: 'Cleared',        flags: 0 },
  { name: 'Kevin Park',    email: 'kevin.park@outlook.com',          score: null,  assignedOn: 'Apr 02, 2026', status: 'Lapsed - Not Attempted', completedOn: null,          verdict: null,            flags: null },
  { name: 'Rachel Green',  email: 'rachel.g@my-cpe.com',            score: '82%', assignedOn: 'Mar 03, 2026', status: 'Completed',             completedOn: 'Mar 06, 2026', verdict: 'Cleared',        flags: 0 },
];

const AssessmentDetail = ({ assessment, fromScreen, onNavigate }: AssessmentDetailProps) => {
  const entryCount = Math.max(assessment.invited || 0, assessment.completedDen || 0);
  const entries = entryCount > 0 ? detailPool.slice(0, entryCount) : [];

  const backLabel = fromScreen === 'external-hire' ? 'External Hire' : fromScreen === 'mandatory-assessments' ? 'Mandatory Assessment' : 'Assessments';
  const backScreen = fromScreen === 'external-hire' ? 'external-hire' : fromScreen === 'mandatory-assessments' ? 'mandatory-assessments' : 'assessments';

  const getStatusClass = (status: string) => {
    if (status === 'Completed') return 'ad-badge ad-badge-completed';
    if (status === 'Pending') return 'ad-badge ad-badge-pending';
    return 'ad-badge ad-badge-lapsed';
  };

  const getVerdictClass = (verdict: string | null) => {
    if (!verdict) return '';
    if (verdict === 'Cleared') return 'ad-badge ad-badge-cleared';
    return 'ad-badge ad-badge-review';
  };

  return (
    <div className="ad-page">
      <div className="ad-fixed-header">
        <div className="ad-breadcrumb">
          <span className="ad-breadcrumb-link" onClick={() => onNavigate('dashboard')}>Home</span>
          <span className="ad-breadcrumb-sep">&gt;</span>
          <span className="ad-breadcrumb-link" onClick={() => onNavigate(backScreen)}>{backLabel}</span>
          <span className="ad-breadcrumb-sep">&gt;</span>
          <span className="ad-breadcrumb-current">View Detail</span>
        </div>

        <div className="ad-title-row">
          <h1 className="ad-title">{assessment.name}
            <span className="ad-title-level">{assessment.level}</span>
          </h1>
          <div className="ad-title-actions">
            <button className="ad-btn-export">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              Export Report
            </button>
            <button className="ad-btn-filter">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div className="ad-scroll-body">
        <div className="ad-table-wrap">
          <table className="ad-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Score</th>
                <th>Assigned on</th>
                <th>User Type</th>
                <th>Status</th>
                <th>Completed On</th>
                <th>Proctoring Verdict</th>
                <th>No. of Flags</th>
                <th>
                  Action
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: 4, verticalAlign: 'middle' }}>
                    <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                  </svg>
                </th>
              </tr>
            </thead>
            <tbody>
              {entries.length === 0 && (
                <tr><td colSpan={9} className="ad-empty">No users have been invited to this assessment yet.</td></tr>
              )}
              {entries.map((entry, i) => {
                const userType = getUserType(entry.email);
                const isCompleted = entry.status === 'Completed';
                return (
                  <tr key={i}>
                    <td>
                      <div className="ad-name">{entry.name}</div>
                      <div className="ad-email">{entry.email}</div>
                    </td>
                    <td className="ad-score">{entry.score ?? '-'}</td>
                    <td>{entry.assignedOn}</td>
                    <td>
                      <span className={`ad-user-type ${userType === 'Internal' ? 'ad-internal' : 'ad-external'}`}>
                        {userType}
                      </span>
                    </td>
                    <td><span className={getStatusClass(entry.status)}>{entry.status}</span></td>
                    <td>{entry.completedOn ?? '-'}</td>
                    <td>
                      {entry.verdict
                        ? <span className={getVerdictClass(entry.verdict)}>{entry.verdict}</span>
                        : '-'
                      }
                    </td>
                    <td>
                      {entry.flags !== null
                        ? <span className="ad-flags-badge">{entry.flags}</span>
                        : '-'
                      }
                    </td>
                    <td>
                      {isCompleted && (
                        <div className="ad-actions">
                          <button className="ad-action-btn" title="Download">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7162EA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                              <polyline points="7 10 12 15 17 10"/>
                              <line x1="12" y1="15" x2="12" y2="3"/>
                            </svg>
                          </button>
                          <button className="ad-action-btn" title="View">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7162EA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                              <circle cx="12" cy="12" r="3"/>
                            </svg>
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {entries.length > 0 && (
          <div className="ad-pagination-bar">
            <div className="ad-pagination-left">
              Showing
              <select className="ad-per-page-select">
                <option>10</option>
                <option>25</option>
                <option>50</option>
              </select>
              Of <strong>{entries.length}</strong> Records
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AssessmentDetail;
