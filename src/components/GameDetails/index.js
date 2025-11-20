import {Component} from 'react'

import SimilarContext from '../../contexts/SimilarContext'

import './index.css'

class GameDetails extends Component {
  render() {
    const {eachItem} = this.props
    return (
      <SimilarContext.Consumer>
        {value => {
          const {selectedId, updateSelected} = value
          console.log(selectedId)
          const updateThisAsSelected = () => {
            updateSelected(eachItem.id)
          }
          return (
            <li>
              <button
                type="button"
                data-testid={`${eachItem.id.toLowerCase()}Button`}
                className="btn-gd"
                onClick={updateThisAsSelected}
              >
                <img
                  src={eachItem.imageUrl}
                  alt={eachItem.id}
                  className="img-gd"
                />
              </button>
            </li>
          )
        }}
      </SimilarContext.Consumer>
    )
  }
}

export default GameDetails
