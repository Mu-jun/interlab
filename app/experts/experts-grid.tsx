import { Expert } from '@/data/experts';
import { toDriveImageUrl } from '@/utils/image';

type ExpertGridProps = {
  experts: Expert[];
};

export default function ExpertsGrid({ experts }: ExpertGridProps) {
  console.log('experts', experts);

  return (
    <div className="experts-grid">
      {experts.map((expert) => {
        return (
          <article className="expert-card" key={expert.name}>
            <div
              className="expert-card__photo"
              role="img"
              aria-label={`${expert.name} 멘토 프로필 이미지`}
              style={{
                backgroundImage: `url("${toDriveImageUrl(expert.image)}")`,
              }}
            />
            <div className="expert-card__body">
              <div className="expert-card__heading">
                <div>
                  <h2>{expert.name} 멘토</h2>
                  <p>
                    {expert.intro1}
                    <br />
                    {expert.intro2}
                  </p>
                </div>
                <span className="expert-card__plus" aria-hidden="true">
                  ＋
                </span>
              </div>
              <ul>
                {expert.career?.map((detail, index) => (
                  <li key={index}>{detail}</li>
                ))}
              </ul>
            </div>
          </article>
        );
      })}
    </div>
  );
}
