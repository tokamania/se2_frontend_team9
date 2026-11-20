/**
 * Rate the driver after a completed ride (mockups M-7, M-8 blocked, M-9 success).
 * Backend: GET /rides/{rideId}, POST /ratings
 * TODO(F2): ride summary, star picker, comment (max 300), success / guidelines warning.
 */
import { useParams } from 'react-router-dom';

export default function RateRidePage() {
  const { rideId } = useParams();

  return (
    <section>
      <h1>Ride Completed!</h1>
      <p>Rate ride #{rideId}</p>
    </section>
  );
}
