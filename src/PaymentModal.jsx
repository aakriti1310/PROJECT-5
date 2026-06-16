import React, { Component } from 'react';

export default class PaymentModal extends Component {
  constructor(props) {
    super(props);
    this.state = {
      selectedMethod: '',
      isPaid: false,
    };
  }

  handleMethodSelect = (method) => {
    this.setState({ selectedMethod: method });
  };

  handleConfirm = () => {
    if (!this.state.selectedMethod) {
      alert("Please select a payment method!");
      return;
    }
    this.setState({ isPaid: true });
  };

  render() {
    const { course, onClose } = this.props;
    const { selectedMethod, isPaid } = this.state;

    if (!course) return null;

    return (
      <div className="modal-backdrop">
        <div className="modal-content">
          <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
            &times;
          </button>
          
          {!isPaid ? (
            <div className="payment-flow">
              <h2>Purchase Course</h2>
              <div className="modal-details-card">
                <span className="modal-course-category" data-category={course.category}>
                  {course.category || 'Course'}
                </span>
                <h3 className="modal-course-name">{course.name}</h3>
                <div className="modal-course-price">
                  <span>Price:</span> <strong>{course.price}</strong>
                </div>
              </div>
              
              <h4 className="payment-heading">Choose Payment Method</h4>
              <div className="payment-options">
                <button
                  type="button"
                  className={`payment-option-card ${selectedMethod === 'UPI' ? 'selected' : ''}`}
                  onClick={() => this.handleMethodSelect('UPI')}
                >
                  <span className="option-icon">⚡</span>
                  <div className="option-info">
                    <span className="option-title">UPI</span>
                    <span className="option-desc">Pay instantly using GPay, PhonePe, UPI ID</span>
                  </div>
                </button>

                <button
                  type="button"
                  className={`payment-option-card ${selectedMethod === 'Debit Card' ? 'selected' : ''}`}
                  onClick={() => this.handleMethodSelect('Debit Card')}
                >
                  <span className="option-icon">💳</span>
                  <div className="option-info">
                    <span className="option-title">Debit Card</span>
                    <span className="option-desc">Any major Bank Debit Card</span>
                  </div>
                </button>

                <button
                  type="button"
                  className={`payment-option-card ${selectedMethod === 'Credit Card' ? 'selected' : ''}`}
                  onClick={() => this.handleMethodSelect('Credit Card')}
                >
                  <span className="option-icon">🏦</span>
                  <div className="option-info">
                    <span className="option-title">Credit Card</span>
                    <span className="option-desc">Visa, MasterCard, Amex</span>
                  </div>
                </button>
              </div>

              <button className="confirm-btn" onClick={this.handleConfirm}>
                Confirm Payment
              </button>
            </div>
          ) : (
            <div className="success-screen">
              <div className="success-icon-wrapper">
                <svg className="success-checkmark-svg" viewBox="0 0 52 52">
                  <circle className="success-checkmark-circle" cx="26" cy="26" r="25" fill="none" />
                  <path className="success-checkmark-check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8" />
                </svg>
              </div>
              <h2>Payment Successful!</h2>
              <p className="success-msg">
                Congratulations! You have successfully enrolled in <strong>{course.name}</strong>.
              </p>
              <div className="success-details">
                <div><span>Receipt mode:</span> <strong>{selectedMethod}</strong></div>
                <div><span>Transaction:</span> <strong>TXN-{Math.floor(Math.random() * 9000000) + 1000000}</strong></div>
              </div>
              <button className="close-success-btn" onClick={onClose}>
                Start Learning
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }
}
