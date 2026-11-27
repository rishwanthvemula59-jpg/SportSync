import React, { useState } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import {
  decodeTeamNumber,
  encodeTeamNumber,
  extendedGCD,
  modularInverse,
  modularPower,
} from '../utils/mathematics';
import { PageHeader } from '../components/layout/PageHeader';
import { SelectField } from '../components/ui/SelectField';
import { Button } from '../components/ui/Button';
import { ResultPanel } from '../components/ui/ResultPanel';
import { SectionHeading } from '../components/ui/SectionHeading';
import { MathExplanation } from '../components/mathematics/MathExplanation';
import { ExpandableExplanation } from '../components/ui/ExpandableExplanation';

const ENCODING_KEY = 3;
const MODULUS = 7;

export const TeamCodes: React.FC = () => {
  const [teamNumber, setTeamNumber] = useState(2);
  const [encodedValue, setEncodedValue] = useState<number | null>(null);
  const [decodedValue, setDecodedValue] = useState<number | null>(null);

  const inverseInfo = modularInverse(ENCODING_KEY, MODULUS);
  const decodingKey = inverseInfo.inverse ?? 5;

  const encodeCalc = encodeTeamNumber(teamNumber, ENCODING_KEY, MODULUS);
  const decodeCalc =
    encodedValue !== null
      ? decodeTeamNumber(encodedValue, decodingKey, MODULUS)
      : null;

  const extGcd = extendedGCD(MODULUS, ENCODING_KEY);
  const fermatCheck = modularPower(ENCODING_KEY, MODULUS - 1, MODULUS);
  const fermatInverse = modularPower(ENCODING_KEY, MODULUS - 2, MODULUS);

  const handleSelectTeam = (value: string) => {
    setTeamNumber(Number(value));
    setEncodedValue(null);
    setDecodedValue(null);
  };

  const handleEncode = () => {
    const res = encodeTeamNumber(teamNumber, ENCODING_KEY, MODULUS);
    setEncodedValue(res.output);
    setDecodedValue(null);
  };

  const handleDecode = () => {
    if (encodedValue === null) return;
    const res = decodeTeamNumber(encodedValue, decodingKey, MODULUS);
    setDecodedValue(res.output);
  };

  const handleReset = () => {
    setTeamNumber(2);
    setEncodedValue(null);
    setDecodedValue(null);
  };

  const teamOptions = [1, 2, 3, 4, 5, 6].map((n) => ({
    value: n,
    label: `Team ${n}`,
  }));

  return (
    <div>
      <PageHeader
        eyebrow="Module 05 · Modular Multiplication & Inverse"
        title="A number becomes a code."
        description="Discover how modular arithmetic can transform and recover team identification numbers."
      />

      <div className="workspace-grid">
        {/* Horizontal Mathematical Workflow */}
        <div className="workspace-panel">
          <SectionHeading
            title="Encoding & Recovery Flow"
            subtitle={`Encoding Key = ${ENCODING_KEY} · Decoding Key = ${decodingKey} · Modulus = ${MODULUS}`}
          />

          <div className="cipher-flow">
            <div className="cipher-stage revealed">
              <div className="cipher-stage-label">Original Team Number</div>
              <div className="cipher-stage-number">{teamNumber}</div>
              <div className="cipher-stage-sub">Input (1 to 6)</div>
            </div>

            <div className="cipher-connector">
              <ArrowRight size={18} />
              <span>× {ENCODING_KEY} mod {MODULUS}</span>
            </div>

            <div className={`cipher-stage${encodedValue !== null ? ' revealed' : ''}`}>
              <div className="cipher-stage-label">Encoded Number</div>
              <div className="cipher-stage-number">
                {encodedValue !== null ? encodedValue : '—'}
              </div>
              <div className="cipher-stage-sub">
                {encodedValue !== null ? 'Encoded output' : 'Select Encode'}
              </div>
            </div>

            <div className="cipher-connector">
              <ArrowRight size={18} />
              <span>× {decodingKey} mod {MODULUS}</span>
            </div>

            <div className={`cipher-stage${decodedValue !== null ? ' revealed' : ''}`}>
              <div className="cipher-stage-label">Recovered Team Number</div>
              <div className="cipher-stage-number">
                {decodedValue !== null ? decodedValue : '—'}
              </div>
              <div className="cipher-stage-sub">
                {decodedValue !== null ? 'Original recovered' : 'Select Decode'}
              </div>
            </div>
          </div>

          <div className="math-formula-block" style={{ marginTop: '24px', marginBottom: 0 }}>
            <div className="math-formula-label">Multiplicative Inverse Property</div>
            <div className="math-formula-expr">
              ({ENCODING_KEY} × {decodingKey}) mod {MODULUS} ={' '}
              {(ENCODING_KEY * decodingKey) % MODULUS}
            </div>
            <p className="field-hint" style={{ marginTop: '6px' }}>
              {decodingKey} is the multiplicative inverse of {ENCODING_KEY} modulo {MODULUS}.
              Multiplying by {ENCODING_KEY} and then by {decodingKey} modulo {MODULUS} is
              equivalent to multiplying by 1.
            </p>
          </div>

          <p className="field-hint" style={{ marginTop: '14px' }}>
            Educational Cipher Notice: This demonstration illustrates modular multiplication and
            multiplicative inverses. It is not intended for secure authentication or production
            encryption.
          </p>
        </div>

        {/* Controls & Math */}
        <div className="workspace-sidebar">
          <div className="workspace-panel">
            <SectionHeading title="Code Controls" />
            <SelectField
              id="team-number-select"
              label="Select Team Number"
              value={teamNumber}
              options={teamOptions}
              onChange={handleSelectTeam}
              hint="Supports team numbers 1 through 6 modulo 7."
            />

            <div className="btn-row" style={{ marginTop: '20px' }}>
              <Button variant="primary" onClick={handleEncode}>
                Encode
              </Button>
              <Button
                variant="secondary"
                onClick={handleDecode}
                disabled={encodedValue === null}
              >
                Decode
              </Button>
              <Button variant="text" onClick={handleReset}>
                <RotateCcw size={15} />
                Reset
              </Button>
            </div>
          </div>

          <ResultPanel
            label="Transformation State"
            value={
              decodedValue !== null
                ? `Recovered: ${decodedValue}`
                : encodedValue !== null
                  ? `Code: ${encodedValue}`
                  : `Team ${teamNumber}`
            }
            support={
              decodedValue !== null
                ? `Encoded ${encodedValue} was decoded back to Team ${decodedValue}.`
                : encodedValue !== null
                  ? `Team ${teamNumber} encoded to ${encodedValue}. Click Decode to recover it.`
                  : 'Click Encode to transform the selected team number.'
            }
            note="We multiply the team number and calculate the remainder to create a code. Using the multiplicative inverse, we recover the original number."
          />

          {encodedValue !== null && (
            <MathExplanation
              concept="Modular Inverse"
              formula={
                decodeCalc
                  ? 'Recovered = (Encoded × 5) mod 7'
                  : 'Encoded = (Team × 3) mod 7'
              }
              substituted={
                decodeCalc
                  ? `(${encodedValue} × ${decodingKey}) mod ${MODULUS}`
                  : `(${teamNumber} × ${ENCODING_KEY}) mod ${MODULUS}`
              }
              steps={decodeCalc ? decodeCalc.steps : encodeCalc.steps}
              result={
                decodeCalc
                  ? `Recovered Team ${decodeCalc.output}`
                  : `Encoded Number ${encodeCalc.output}`
              }
              practicalExplanation="Because 3 and 7 are coprime, every non-zero team number from 1 to 6 maps to a unique code and recovers cleanly."
            />
          )}

          <ExpandableExplanation
            title="Finding the Decoding Key: Extended Euclidean & Fermat's Little Theorem"
            defaultOpen={false}
          >
            <p style={{ marginBottom: '10px' }}>
              <strong>1. Extended Euclidean Algorithm</strong>
            </p>
            <ul className="math-steps-list" style={{ marginBottom: '12px' }}>
              {extGcd.steps.map((s, idx) => (
                <li key={idx} className="math-step-item">
                  <span className="math-step-expr">{s.equation}</span>
                </li>
              ))}
              <li className="math-step-item">
                <span className="math-step-expr">1 = 7 - 2 × 3</span>
              </li>
              <li className="math-step-item">
                <span className="math-step-expr">-2 mod 7 = {decodingKey}</span>
              </li>
            </ul>

            <p style={{ marginBottom: '10px' }}>
              <strong>2. Fermat&apos;s Little Theorem</strong>
            </p>
            <ul className="math-steps-list">
              <li className="math-step-item">
                <span className="math-step-expr">
                  3⁶ mod 7 = {fermatCheck} (since 7 is prime)
                </span>
              </li>
              <li className="math-step-item">
                <span className="math-step-expr">
                  3⁵ mod 7 = {fermatInverse} (since 3 × 3⁵ ≡ 1 mod 7)
                </span>
              </li>
            </ul>
            <p style={{ marginTop: '10px' }}>
              Both methods produce the same decoding key: <strong>{decodingKey}</strong>.
            </p>
          </ExpandableExplanation>
        </div>
      </div>
    </div>
  );
};
