import React from "react";

const ANIMATION_SPEED_MS = 20; 
const NUMBER_OF_ELEMENTS = 20;  

export default class SortingVisualizer extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      array: [],
    };
  }

  componentDidMount() {
    this.generateArray();
  }

  generateArray() {
    const arr = [];
    for (let i = 0; i < NUMBER_OF_ELEMENTS; i++) {
      arr.push(Math.floor(Math.random() * 100));
    }
    this.setState({ array: arr });
  }

  mergeSort() {
    const arr = this.state.array.slice();
    const animations = [];

    this.mergeSortHelper(arr, 0, arr.length - 1, animations);

    for (let i = 0; i < animations.length; i++) {
      setTimeout(() => {
        this.setState({ array: animations[i] });
      }, i * ANIMATION_SPEED_MS);
    }
  }

  mergeSortHelper(arr, left, right, animations) {
    if (left >= right) return;

    const mid = Math.floor((left + right) / 2);

    this.mergeSortHelper(arr, left, mid, animations);
    this.mergeSortHelper(arr, mid + 1, right, animations);

    this.merge(arr, left, mid, right, animations);
  }

  merge(arr, left, mid, right, animations) {
    const temp = [];
    let i = left;
    let j = mid + 1;

    while (i <= mid && j <= right) {
      if (arr[i] <= arr[j]) {
        temp.push(arr[i++]);
      } else {
        temp.push(arr[j++]);
      }
    }

    while (i <= mid) temp.push(arr[i++]);
    while (j <= right) temp.push(arr[j++]);

    for (let k = left; k <= right; k++) {
      arr[k] = temp[k - left];
    }

    animations.push(arr.slice());
  }

  render() {
    return (
      <div style={{ textAlign: "center" }}>
        <h2>Merge Sort Visualizer</h2>

        <div style={{ fontSize: "24px", margin: "20px" }}>
          {this.state.array.join(" , ")}
        </div>

        <button onClick={() => this.generateArray()}>
          Generate New Numbers
        </button>

        <button onClick={() => this.mergeSort()}>
          Merge Sort
        </button>
      </div>
    );
  }
}

