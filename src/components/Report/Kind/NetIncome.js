import React from 'react';
import PropTypes from 'prop-types';
import abbreviate from 'number-abbreviate';
import {
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import Amount from '../../Amount';
import { Statistic } from 'semantic-ui-react';
import Currency from '../../../entities/Currency';

const NetIncomeTooltip = ({ active, payload, label, currency }) => {
  if (!active || !payload || !payload.length) {
    return null;
  }

  const code = currency || 'USD';

  return (
    <div className="recharts-tooltip-wrapper mono">
      <div>{label}</div>
      {payload.map((entry) => (
        <div key={entry.dataKey}>
          <strong>{entry.name}: </strong>
          <Amount
            code={code}
            value={Currency.numberToCents(entry.value, code)}
            showCents={false}
          />
        </div>
      ))}
    </div>
  );
};

class NetIncome extends React.Component {
  render() {
    const { data, base, currency } = this.props;
    const series = data.series
      ? data.series[0].map((income, idx) => income - data.series[1][idx])
      : [];
    const chartData = data.labels
      ? data.labels.map((label, idx) => ({
          label,
          netIncome: series[idx]
        }))
      : [];
    const nonEmptyValues = series.filter((val) => val !== 0);

    return (
      <React.Fragment>
        {nonEmptyValues.length > 0 && (
          <div className="mt-report-stats">
            <Statistic.Group size="mini">
              <Statistic>
                <Statistic.Value>
                  <Amount
                    code={base}
                    value={Currency.numberToCents(
                      nonEmptyValues.reduce((sum, cur) => sum + cur, 0),
                      base
                    )}
                    showCents={false}
                  />
                </Statistic.Value>
                <Statistic.Label>Total net income</Statistic.Label>
              </Statistic>
              <Statistic>
                <Statistic.Value>
                  <Amount
                    code={base}
                    value={Currency.numberToCents(
                      nonEmptyValues.reduce((sum, cur) => sum + cur, 0) /
                        nonEmptyValues.length,
                      base
                    )}
                    showCents={false}
                  />
                </Statistic.Value>
                <Statistic.Label>Average net income</Statistic.Label>
              </Statistic>
            </Statistic.Group>
          </div>
        )}
        <div className="mt-report-chart" style={{ width: '100%', height: 320 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{ top: 20, right: 20, left: 0, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="label" />
              <YAxis tickFormatter={(value) => abbreviate(value, 2)} />
              <Tooltip content={<NetIncomeTooltip currency={currency} />} />
              <Bar dataKey="netIncome" name="Net income">
                {chartData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.netIncome < 0 ? '#f44336' : '#4caf50'}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </React.Fragment>
    );
  }
}

NetIncome.propTypes = {
  currency: PropTypes.string,
  data: PropTypes.shape({
    labels: PropTypes.array,
    series: PropTypes.array
  }),
  base: PropTypes.string
};

export default NetIncome;
