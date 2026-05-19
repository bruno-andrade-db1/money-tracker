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

const ExpenseTagsTooltip = ({ active, payload, label, currency }) => {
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
          {`${entry.value}`}
        </div>
      ))}
    </div>
  );
};

class ExpenseTags extends React.Component {
  render() {
    const { data } = this.props;
    const chartData =
      data && data.labels && data.series
        ? data.labels.map((label, index) => ({
            label,
            value: data.series[0][index]
          }))
        : [];

    const orderedData = [...chartData].reverse();
    const height = (data && data.labels ? data.labels.length : 5) * 48;

    return (
      <div className="mt-report-chart" style={{ width: '100%', height }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            layout="vertical"
            data={orderedData}
            margin={{ top: 20, right: 20, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              type="number"
              tickFormatter={(value) => abbreviate(value, 2)}
            />
            <YAxis dataKey="label" type="category" width={150} />
            <Tooltip content={<ExpenseTagsTooltip currency={this.props.currency} />} />
            <Bar dataKey="value" name="Expense" fill="#8884d8" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }
}

ExpenseTags.propTypes = {
  currency: PropTypes.string,
  data: PropTypes.shape({
    labels: PropTypes.array,
    series: PropTypes.array
  })
};

export default ExpenseTags;
