import React from 'react';
import PropTypes from 'prop-types';
import abbreviate from 'number-abbreviate';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import Currency from '../../../entities/Currency';

const NetWorthTooltip = ({ active, payload, label, currency }) => {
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
          <span>
            {Currency.centsToString(
              Currency.numberToCents(entry.value, code),
              code
            )}{' '}
            {code}
          </span>
        </div>
      ))}
    </div>
  );
};

class NetWorth extends React.Component {
  render() {
    const { data, currency } = this.props;
    const chartData =
      data && data.labels && data.series
        ? data.labels.map((label, index) => ({
            label,
            netWorth: data.series[0][index]
          }))
        : [];

    return (
      <div className="mt-report-chart" style={{ width: '100%', height: 320 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={chartData}
            margin={{ top: 20, right: 20, left: 0, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="label" />
            <YAxis tickFormatter={(value) => abbreviate(value, 2)} domain={[0, 'auto']} />
            <Tooltip content={<NetWorthTooltip currency={currency} />} />
            <Area
              type="monotone"
              dataKey="netWorth"
              name="Net worth"
              stroke="#8884d8"
              fill="#8884d8"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    );
  }
}

NetWorth.propTypes = {
  currency: PropTypes.string,
  data: PropTypes.shape({
    labels: PropTypes.array,
    series: PropTypes.array
  })
};

export default NetWorth;
