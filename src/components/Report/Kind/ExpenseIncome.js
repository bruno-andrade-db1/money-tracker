import React from 'react';
import PropTypes from 'prop-types';
import abbreviate from 'number-abbreviate';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { Statistic } from 'semantic-ui-react';
import Amount from '../../Amount';
import Currency from '../../../entities/Currency';

const ExpenseIncomeTooltip = ({ active, payload, label, currency }) => {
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

class ExpenseIncome extends React.Component {
  render() {
    const { data, base, currency } = this.props;
    const chartData =
      data && data.labels && data.series
        ? data.labels.map((label, index) => ({
            label,
            income: data.series[0][index],
            expense: data.series[1][index]
          }))
        : [];
    const income = data.series ? data.series[0].filter((val) => val !== 0) : [];
    const expense = data.series
      ? data.series[1].filter((val) => val !== 0)
      : [];

    return (
      <React.Fragment>
        <div className="mt-report-stats">
          <Statistic.Group size="mini">
            <Statistic>
              <Statistic.Value>
                <Amount
                  code={base}
                  value={Currency.numberToCents(
                    income.reduce((sum, cur) => sum + cur, 0),
                    base
                  )}
                  showCents={false}
                />
              </Statistic.Value>
              <Statistic.Label>Total income</Statistic.Label>
            </Statistic>
            <Statistic>
              <Statistic.Value>
                <Amount
                  code={base}
                  value={
                    Currency.numberToCents(
                      expense.reduce((sum, cur) => sum + cur, 0),
                      base
                    ) * -1
                  }
                  showCents={false}
                />
              </Statistic.Value>
              <Statistic.Label>Total expense</Statistic.Label>
            </Statistic>
          </Statistic.Group>
        </div>
        <div className="mt-report-chart" style={{ width: '100%', height: 320 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{ top: 20, right: 20, left: 0, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="label" />
              <YAxis tickFormatter={(value) => abbreviate(value, 2)} />
              <Tooltip content={<ExpenseIncomeTooltip currency={currency} />} />
              <Bar dataKey="income" name="Income" fill="#4caf50" />
              <Bar dataKey="expense" name="Expense" fill="#f44336" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </React.Fragment>
    );
  }
}

ExpenseIncome.propTypes = {
  currency: PropTypes.string,
  data: PropTypes.shape({
    labels: PropTypes.array,
    series: PropTypes.array
  }),
  base: PropTypes.string
};

export default ExpenseIncome;
