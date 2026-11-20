/**
 * Details of one ride + join request (mockups M-4, M-5).
 * Backend: GET /rides/{rideId}, POST /rides/{rideId}/join-requests
 * TODO(F2): driver info, route details, price, "Request to Join" / "Pending Approval".
 */
import { useParams } from 'react-router-dom';

export default function RideDetailsPage() {
  const { rideId } = useParams();

  return (
    <section>
      <h1>Ride #{rideId}</h1>
    </section>
  );
}
