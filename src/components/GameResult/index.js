import {Component} from 'react'
import SimilarContext from '../../contexts/SimilarContext'

import './index.css'

class GameResult extends Component {
  render() {
    return (
      <SimilarContext.Consumer>
        {value => {
          const {list, selectedId, otherId, result, playAgain} = value
          const myImg = list.find(each => each.id === selectedId)
          const otherImg = list.find(each => each.id === otherId)
          return (
            <div className="gr-cont1">
              <div className="gr-cont2">
                <div className="gr-cont3">
                  <h1>You</h1>
                  <img
                    src={myImg?.imageUrl}
                    alt="your choice"
                    className="img-sizes"
                  />
                </div>
                <div className="gr-cont3">
                  <h1>Opponent</h1>
                  <img
                    src={otherImg?.imageUrl}
                    alt="opponent choice"
                    className="img-sizes"
                  />
                </div>
              </div>
              <div className="gr-cont4">
                {result === 'DRAW' ? (
                  <p className="p-res">IT IS DRAW</p>
                ) : (
                  <p className="p-res">YOU {result}</p>
                )}
                <button
                  className="play-again-btn"
                  type="button"
                  onClick={playAgain}
                >
                  PLAY AGAIN
                </button>
              </div>
            </div>
          )
        }}
      </SimilarContext.Consumer>
    )
  }
}
export default GameResult
