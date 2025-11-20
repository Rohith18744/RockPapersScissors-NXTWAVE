import React from 'react'

const SimilarContext = React.createContext({
  choicesList: [],
  selectedId: '',
  updateSelected: () => {},
  result: '',
  otherId: '',
  playAgain: () => {},
})
export default SimilarContext
