import featuresImg from '@shared/assets/features-illustration.png';
import { HOME_FEATURES } from './HomeFeatures.const';
import './HomeFeatures.scss';

// Секция преимуществ банка с иллюстрацией и списком возможностей
export const HomeFeatures = () => {
    return (
        <section className="home-features">
            <div className="home-features__image-wrap">
                <img
                    src={featuresImg}
                    alt="NeoBank features illustration"
                    className="home-features__image"
                />
            </div>

            <div className="home-features__content">
                <h2 className="home-features__title">We Provide Many Features You Can Use</h2>
                <p className="home-features__subtitle">
                    You can explore the features that we provide with fun and have their own functions each
                    feature
                </p>
                <ul className="home-features__list">
                    {HOME_FEATURES.map((feature) => (
                        <li key={feature} className="home-features__item">
              <span className="home-features__check" aria-hidden="true">
                ✓
              </span>
                            <span>{feature}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
};
