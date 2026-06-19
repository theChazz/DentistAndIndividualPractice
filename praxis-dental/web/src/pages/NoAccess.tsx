import { useNavigate } from 'react-router-dom';
import { Card, EmptyState, Button, Icon } from '../ds';
import { useAuth } from '../auth/AuthContext';
import { landingPathFor } from '../auth/permissions';

/**
 * Kind empty-state shown when a user lands on an area their role can't reach,
 * or when their role has no console access at all. Sends them back to the
 * landing page their role *can* use (or /login if they truly have nowhere).
 */
export function NoAccess() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const landing = landingPathFor(user?.role);
  const hasSomewhere = landing !== '/no-access';

  return (
    <div style={{ padding: 24 }}>
      <Card style={{ maxWidth: 520, margin: '48px auto' }}>
        <EmptyState
          icon={<Icon name="shield" size={26} />}
          title="You don't have access to this area"
          message="Ask your practice owner if you need it. They can update your role from Settings."
          action={
            hasSomewhere ? (
              <Button
                variant="primary"
                icon={<Icon name="chevronLeft" size={17} />}
                onClick={() => navigate(landing, { replace: true })}
              >
                Back to my home
              </Button>
            ) : (
              <Button variant="secondary" onClick={() => navigate('/login', { replace: true })}>
                Sign out
              </Button>
            )
          }
        />
      </Card>
    </div>
  );
}
