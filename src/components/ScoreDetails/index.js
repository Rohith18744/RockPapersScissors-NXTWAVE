import {Component} from 'react'

import './index.css'
import Para from './StyledComponent'

class ScoreDetails extends Component {
  render() {
    const {score} = this.props
    return (
      <div className="sd-cont1">
        <h1 className="rps">
          ROCK
          <br /> PAPER
          <br /> SCISSORS
        </h1>
        <div className="sd-cont2">
          <Para>Score</Para>
          <Para>{score}</Para>
        </div>
      </div>
    )
  }
}
export default ScoreDetails
