import { useEffect, useState } from 'react';
import bankIcon from '@shared/assets/bank-icon.png';
import { Loader } from '@shared/ui';
import './ExchangeRates.scss';
import { FALLBACK_RATES, TARGET_CURRENCIES, type CurrencyRate } from './ExchangeRates.const';


// Блок курсов валют: при монтировании запрашивает актуальные курсы к рублю из внешнего API
export const ExchangeRates = () => {
    const [rates, setRates] = useState<CurrencyRate[]>(FALLBACK_RATES);
    const [updatedAt, setUpdatedAt] = useState('MSC 09.08.2022');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchRates = async () => {
            try {
                const response = await fetch('https://er-api.com');
                if (!response.ok) throw new Error('Failed to load rates');

                const data = await response.json();
                if (data?.rates) {
                    // API отдаёт стоимость 1 RUB в валюте, поэтому для цены в рублях берём 1 / rate
                    const parsedRates: CurrencyRate[] = TARGET_CURRENCIES.map((code) => {
                        const rawRate = data.rates[code];
                        const rubValue = rawRate ? (1 / rawRate).toFixed(2) : '—';
                        return { code: `${code}:`, rate: rubValue };
                    });
                    setRates(parsedRates);

                    const now = new Date();
                    setUpdatedAt(`MSC ${now.toLocaleDateString('ru-RU')}`);
                }
            } catch {
                // Оставляем резервные значения, чтобы блок не пустовал при сбое сети
            } finally {
                setIsLoading(false);
            }
        };

        fetchRates();
    }, []);

    return (
        <section className="home-rates">
            <div className="home-rates__header">
                <h2 className="home-rates__title">Exchange rate in internet bank</h2>
                <span className="home-rates__updated">Update every 15 minutes, {updatedAt}</span>
            </div>

            <div className="home-rates__body">
                <div>
                    <h3 className="home-rates__subtitle">Currency</h3>

                    {isLoading ? (
                        <Loader size="sm" />
                    ) : (
                        <ul className="home-rates__grid">
                            {rates.map((item) => (
                                <li key={item.code} className="home-rates__item">
                                    <span className="home-rates__code">{item.code}</span>
                                    <span className="home-rates__value">{item.rate}</span>
                                </li>
                            ))}
                        </ul>
                    )}

                    <a href="#all-courses" className="home-rates__link">
                        All courses
                    </a>
                </div>

                <img src={bankIcon} alt="Bank building" className="home-rates__icon" />
            </div>
        </section>
    );
};
