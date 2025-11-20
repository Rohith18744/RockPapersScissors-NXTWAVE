import {Component} from 'react'

import Popup from 'reactjs-popup'
import {RiCloseLine} from 'react-icons/ri'

import './App.css'

import ScoreDetails from './components/ScoreDetails'
import GameDetails from './components/GameDetails'
import GameResult from './components/GameResult'

import SimilarContext from './contexts/SimilarContext'
// eslint-disable-next-line
const choicesList = [
  {
    id: 'ROCK',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/rock-image.png',
  },
  {
    id: 'SCISSORS',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/scissor-image.png',
  },
  {
    id: 'PAPER',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/paper-image.png',
  },
]

class App extends Component {
  state = {
    list: choicesList,
    selectedId: '',
    result: '',
    otherId: '',
    isStarted: false,
    score: 0,
  }

  updateSelected = myId => {
    const {list, score} = this.state
    const random = Math.floor(Math.random() * 3)
    const randomId = list[random].id
    const res = this.knowResult(myId, randomId)
    let updatedScore = score
    if (res === 'WON') {
      updatedScore += 1
    } else if (res === 'LOSE') {
      updatedScore -= 1
    }
    this.setState({
      selectedId: myId,
      result: res,
      otherId: randomId,
      isStarted: true,
      score: updatedScore,
    })
  }

  playAgain = () => {
    this.setState({isStarted: false})
  }

  knowResult = (myId, randomId) => {
    if (myId === randomId) {
      return 'DRAW'
    }
    if (
      (myId === 'ROCK' && randomId === 'PAPER') ||
      (myId === 'SCISSORS' && randomId === 'ROCK') ||
      (myId === 'PAPER' && randomId === 'SCISSORS')
    ) {
      return 'LOSE'
    }
    return 'WON'
  }

  render() {
    const {list, selectedId, result, otherId, isStarted, score} = this.state
    return (
      <SimilarContext.Provider
        value={{
          list,
          selectedId,
          updateSelected: this.updateSelected,
          result,
          otherId,
          playAgain: this.playAgain,
        }}
      >
        <div className="main-container">
          <ScoreDetails score={score} />
          {!isStarted ? (
            <ul className="gd-ul">
              {choicesList.map(eachItem => (
                <GameDetails key={eachItem.id} eachItem={eachItem} />
              ))}
            </ul>
          ) : (
            <GameResult />
          )}

          <Popup
            modal
            trigger={
              <button type="button" className="trigger-btn">
                Rules
              </button>
            }
          >
            {close => (
              <div className="popup-position">
                <button type="button" className="close-btn" onClick={close}>
                  <RiCloseLine />
                </button>
                <img
                  src="https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/rules-image.png"
                  alt="rules"
                  className="rules-img"
                />
              </div>
            )}
          </Popup>
        </div>
      </SimilarContext.Provider>
    )
  }
}

export default App
