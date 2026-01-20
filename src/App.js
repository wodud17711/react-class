import logo from './logo.svg';
import './App.css';
import { useState } from 'react';

/*

JSX 문법

1. class를 넣을 때는 className=''
2. 변수를 꽂을 때는 { 변수명 }
3. style을 넣을때는 style={{이름: '값'}}

useState 는 변경이 일어나는 개체에만 사용한다.

array 데이터를 묶을때는 [] 쓰기

onclick={} 안에는 항상 함수를 넣기


컴포넌트 만드는 방법

1. function을 만든다.
2. return() 안에 html을 담는다.
3. 컴포넌트를 호출하는 곳으로가서 <함수명></함수명>을 쓴다.


동적 UI 만드는 방법

1. html css로 미리 디자인을 완성시켜 놓는다.
2. UI의 현재 상태를 state에 저장한다.
3. state에 따라 UI가 어떻게 보일지 코드를 작성한다.


map 함수

1. array 자료 갯수만큼 함수 안의 코드를 실행시켜준다.
2. 파라메터에는 array 안에 있던 데이터가 순서대로 들어간다.
3. return문 안에 코드를 작성하면, array로 담아준다.

*/


function App() {

  let post = '서면 맛집'
  let [글제목, 글제목변경] = useState(['남성코트 추천', '여성코트 추천', '여성바지 추천'])

  let [따봉, 따봉변경] = useState(0);
  let [modal, setModal] = useState(false);
  
  let result = [1,2,3].map(function(a){
    return '12123123'
  })

  console.log(result)


  return (
    <div className='App'>
      <div className='black-nav'>
        <h4>Blog</h4>
      </div>

      <button onClick={()=>{

        let copy = [...글제목];
        copy.sort((a,b) => a.localeCompare(b));
        글제목변경(copy);

      }}>가나다순 정렬</button>


      <button onClick={()=>{

        let copy = [...글제목];
        copy[0] = '남성바지 추천'
        글제목변경(copy);
      }}>수정</button>

      {/* <div className='list'>
        <h4>{글제목[0]} <span onClick={()=>{따봉변경(따봉+1)}}>👍</span>{따봉}</h4>
        <p>1월 20일</p>
      </div>
      <div className='list'>
        <h4>{글제목[1]}</h4>
        <p>1월 20일</p>
      </div>
      <div className='list'>
        <h4 onClick={()=>{
          // modal == true ? setModal(false) : setModal(true);
          setModal(!modal)
          }}>{글제목[2]}</h4>
        <p>1월 20일</p>
      </div> */}

      {
        글제목.map(function(a, b){
          return (<div className='list' key={b}>
        <h4>{a} <span onClick={()=>{따봉변경(따봉+1)}}>
          👍</span>{따봉}</h4>
        <p>1월 20일</p>
      </div>)
        })
      }



      {
        // 조건식 ? 참일때 실행 될 코드 : 거짓일 때 실행 될 코드
        modal == true ? <Modal/> : null
      }

    </div>
  );
}




function Modal(){
  return(
    <div className='modal'>
      <h4>글제목</h4>
      <p>날짜</p>
      <p>상세내용</p>
    </div>
  )
}




export default App;
