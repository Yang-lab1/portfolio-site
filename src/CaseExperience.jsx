import React from 'react';
import './case-experience.css';

const steps = [
  {
    label: ['Grip the handle', '握住提手'],
    photos: [
      ['Fingers reaching around the handle', '手指伸入提手'],
      ['Hand gripping the handle', '手握紧提手'],
    ],
  },
  {
    label: ['Release the latch', '旋开锁扣'],
    photos: [
      ['Fingers on the rotary latch', '手指捏住旋转锁扣'],
      ['Latch turned to release the lid', '转动锁扣，解锁箱盖'],
    ],
  },
  {
    label: ['Lift the lid', '掀开箱盖'],
    photos: [
      ['Fingers under the front edge of the lid', '手指托住箱盖前沿'],
      ['Lid raised to reveal the interior', '箱盖抬起，露出内部面板'],
    ],
  },
  {
    label: ['Select and weigh a sample', '选择样品并称重'],
    photos: [
      ['Selecting a sample on the touchscreen', '在触摸屏上选择样品'],
      ['Placing the sample on the weighing platform', '将样品放到称重台上'],
    ],
  },
];

export function CaseExperience({ lang }) {
  const l = lang === 'zh' ? 1 : 0;
  return <section className="case-experience" aria-labelledby="case-experience-heading">
    <h2 id="case-experience-heading">{['User experience', '用户体验'][l]}</h2>
    <ol className="case-experience-steps">
      {steps.map(({ label, photos }, step) =>
        <li key={label[0]}>
          <div className="case-experience-pair">
            {photos.map((description, index) =>
              <img key={description[0]} src={'/portfolio/cmf-studies/action-' + (2 * step + index + 1) + '.webp'}
                width="418" height="282" loading="lazy" decoding="async" alt={description[l]}/>
            )}
          </div>
          <h3>{label[l]}</h3>
        </li>
      )}
    </ol>
  </section>;
}
