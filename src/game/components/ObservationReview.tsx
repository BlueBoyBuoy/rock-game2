import { CheckCircle2, XCircle, CircleHelp } from 'lucide-react';
import type { ObservationCheck } from '../detective-rules';

export function ObservationReview({ checks }: { checks: ObservationCheck[] }) {
  return <section className="observation-review" aria-labelledby="observation-review-title">
    <h4 id="observation-review-title">Observation verification</h4>
    <p>{checks.filter(check => check.status === 'correct').length} of 3 observations correct</p>
    <dl>
      {checks.map(check => <div key={check.property} className={`observation-check observation-check-${check.status}`}>
        <dt>{check.property}</dt>
        <dd>
          <strong>{check.status === 'correct' ? <CheckCircle2 size={14} /> : check.status === 'incorrect' ? <XCircle size={14} /> : <CircleHelp size={14} />}
            {check.status === 'correct' ? 'Correct' : check.status === 'incorrect' ? 'Incorrect' : 'Not recorded'}
          </strong>
          <span>Your selection: {check.selected || 'Unknown'}</span>
          {check.status !== 'correct' && <span>Correct observation: {check.expected}</span>}
        </dd>
      </div>)}
    </dl>
  </section>;
}