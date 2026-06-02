import React from "react";

export default class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      hasError: false
    };
  }

  static getDerivedStateFromError() {
    return {
      hasError: true
    };
  }

  componentDidCatch(error) {
    console.error(error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          className="
          min-h-screen
          flex
          items-center
          justify-center
          p-6
        "
        >
          <div
            className="
            text-center
            max-w-md
          "
          >
            <h1
              className="
              text-2xl
              font-bold
            "
            >
              Something went wrong
            </h1>

            <button
              onClick={() =>
                window.location.reload()
              }
              className="
              mt-4
              bg-blue-600
              text-white
              px-4
              py-2
              rounded
            "
            >
              Reload App
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
