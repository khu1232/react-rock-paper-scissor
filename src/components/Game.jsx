import { Component } from 'react'
import './Game.css'
export default class Game extends Component {
    constructor(props){
        super(props)
        this.state={
            playerVal:null,compVal:null,playerScore:0,compuScore:0,
        }
    }
    WinnerPattern = (playerVal ,compVal) =>{
        if(playerVal==compVal){
            return 0
        }
        else if(playerVal =="rock" && compVal=="scissors" || playerVal=="scissor" && compVal=="paper" || playerVal=="paper" && compVal=="rock"){
            return 1
        }
        else{
            return -1
        }

    }
    finalCall=(playerVal)=>{
        const options = ['rock' ,'paper' ,'scissors']
        const compC = options[Math.floor(Math.random() * options.length)]
        const valu_fin = this.WinnerPattern(playerVal, compC)
        if(valu_fin == 1){
            console.log("Hello")
            this.setState({
                playerVal:playerVal,
                compVal:compC,
                playerScore:this.state.playerScore+1
            })
        }
        else if(valu_fin == -1){
            console.log("Hello")
            this.setState({
                playerVal:playerVal,
                compVal:compC,
                compuScore : this.state.compuScore+1
            })
        }
        else{
            console.log("Hello")
            this.setState({
                compVal:compC,
                playerVal:playerVal
            })
        }

    }
  render() {
    const {playerVal,compVal,playerScore,compuScore} = this.state
    return (
      <div className="container">
        <h1>Wecome to Rock, Paper, Scissor Game</h1>
        <div className='btn'>
            <button onClick={()=>this.finalCall("rock")}>Rock</button>
            <button onClick={()=>this.finalCall("paper")}>Paper</button>
            <button onClick={()=>this.finalCall("scissors")}>Scissors</button>
        </div>
        <div className="display">
            <p>Player choice: {playerVal}</p>
            <p>Computer's Choice:{compVal}</p>
            <h3>Player Score : {playerScore}</h3>
            <h3>Computer Score : {compuScore}</h3>
        </div>
      </div>
    )
  }
}
