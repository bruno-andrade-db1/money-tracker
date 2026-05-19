import React from 'react';
import { Modal, Button } from 'semantic-ui-react';
import ReactCalendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

class Calendar extends React.Component {
  state = {
    activeStartDate: null,
    from: null,
    to: null
  };

  handleDayClick = value => {
    if (Array.isArray(value)) {
      const [from, to] = value;
      this.setState({ from, to: to || null });
      return;
    }

    this.setState({ from: value, to: null });
  };

  handleMonthChange = ({ activeStartDate }) => {
    this.setState({ activeStartDate });
  };

  handleResetClick = () => {
    this.setState({
      activeStartDate: null,
      from: null,
      to: null
    });
  };

  handleApplyClick = () => {
    const { from, to } = this.state;
    if (!from) return;

    const dateStart = new Date(from);
    const dateEnd = new Date(to || from);

    this.props.changeFilterDate({
      dateStart: dateStart.setHours(0, 0, 0),
      dateEnd: dateEnd.setHours(23, 59, 59)
    });
    this.props.toggleFilterCalendar();
  };

  render() {
    const { activeStartDate, from, to } = this.state;

    return (
      <Modal
        open={this.props.isCalendarOpen}
        onClose={this.props.toggleFilterCalendar}
        className="transactions-filter-modal"
        closeIcon
        size="small"
      >
        <Modal.Header>Show transactions in range</Modal.Header>
        <Modal.Content>
          <ReactCalendar
            selectRange
            showDoubleView={!this.props.isMobile}
            showNeighboringMonth
            next2Label={null}
            prev2Label={null}
            value={from ? [from, to || from] : null}
            activeStartDate={activeStartDate}
            onActiveStartDateChange={this.handleMonthChange}
            onChange={this.handleDayClick}
          />
        </Modal.Content>
        <Modal.Actions>
          <Button content="Reset" onClick={this.handleResetClick} />
          <Button
            content="Apply"
            onClick={this.handleApplyClick}
            positive
            disabled={this.state.from === null && this.state.to === null}
          />
        </Modal.Actions>
      </Modal>
    );
  }
}

export default Calendar;
