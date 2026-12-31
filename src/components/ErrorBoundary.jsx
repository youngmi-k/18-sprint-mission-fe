import { Component } from 'react';
import Button from './Button';
import styles from './ErrorBoundary.module.css';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error(error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      const { fullScreen = false } = this.props;
      const fallbackClass = fullScreen
        ? `${styles.fallback} ${styles.fullScreen}`
        : styles.fallback;

      return (
        <div className={fallbackClass} role="alert">
          <p className={styles.message}>
            화면을 표시하는 중 문제가 발생했습니다.
          </p>
          <Button onClick={this.handleReset}>다시 시도</Button>
        </div>
      );
    }

    return this.props.children;
  }
}
