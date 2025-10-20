const hexaColor = () => {
  let str = '0123456789abcdef'
  let color = ''
  for (let i = 0; i < 6; i++) {
    let index = Math.floor(Math.random() * str.length)
    color += str[index]
  }
  return '#' + color
}

const HexaColor = () => {
    const usedColor = hexaColor();
    return (<div style={{borderRadius: '15px', backgroundColor: usedColor, margin: '5px 50px', color: '#FFF', padding: 20, textAlign: 'center', fontSize: 30}}>{usedColor}</div>
)}

export default HexaColor;