import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
/*

JSX 문법

1. class를 넣을 때는 className.
2. 변수를 꽂을 때는 {변수명}.
3. style을 넣을 때는 style={{이름: '값'}}.


컴포넌트 만드는법

1. funection을 만든다.
2. return() 안에 html을 담는다.
3. 컴포넌트를 호출하는 곳으로 가서 <함수명></함수명>을 쓴다.


동적 UI 만드는 방법

1. html css로 미리 디자인을 완성시켜 놓는다.
2. UI의 현재 상태를 state에 저장한다.
3. state에 따라 UI가 어떻게 보일지 코드를 작성한다.

map함수

1. array 자료 갯수만큼 함수 안의 코드를 실행시켜준다.
2. 파라메터에는 array안에 있던 데이터가 순서대로 들어간다.
3. return문 안에 코드를 작성하면, array로 담아준다.

props

부모 컴포넌트에서 자식 컴포넌트로 state 전송하는 법

1.자식컴포넌트를 사용 하는 곳으로 가서 <자식컴포넌트 작명={state이름}>
2.자식컴포넌트를 만드는 곳으로 가서 props를 파라미터로 등록 후 props.작명 사용

*/


function App() {

  let post = '서면 맛집'
  let [글제목, 글제목변경] = useState(['남성 코트 추천', '여성 코트 추천', '여성 바지 추천']);
  let [따봉, 따봉변경] = useState([0,0,0]);
  let [title, setTitle] = useState(0);
  let [입력값, 입력값변경] = useState('');


  let [modal, setModal] = useState(false);


  let result = [1,2,3].map(function(){
    return '123123333'  
  })

  console.log(result);

  return (
    <div className="App">
      <div className={"black-nav"}>
        <h4>Blog</h4>
      </div>


      <button onClick={() => {
        let copy = [...글제목];
        copy.sort((a, b) => a.localeCompare(b));
        글제목변경(copy);
      }}>
      
      가나다순정렬</button>

      <button onClick={()=>{



        let copy = [...글제목];
        copy[0] = '남성 바지 추천';
        글제목변경(copy);
      }}>수정</button>

      {/* <div className="list">
        <h4>{글제목[0]} <span onClick={()=>{따봉변경(따봉+1)}}>👍</span>{따봉}</h4>
        <p>1월 20일</p>
      </div>
      <div className="list">
        <h4>{글제목[1]}</h4>
        <p>1월 20일</p>
      </div>
       <div className="list">
        <h4 onClick={()=>setModal(!modal)}>{글제목[2]}</h4>
        <p>1월 20일</p>
      </div> */}


      {

        글제목.map(function(a, i){
          return (
                <div className="list" key={i}>
                <h4 onClick={()=>{
                  setModal(true);
                  setTitle(i);
                }}>{글제목[i]} 
                <span onClick={(e)=>{
                  e.stopPropagation();
                  let copy = [...따봉];
                  copy[i] = copy[i] + 1;
                  따봉변경(copy)
                }}>
                  ✌</span>{따봉[i]}</h4>
                <p>1월 20일</p>
                <button onClick={()=>{
                  let copy = [...글제목];
                  copy.splice(i, 1);
                  글제목변경(copy);
                }}>삭제</button>
                </div>
          )
        })
      }

      <input onChange={(e)=>{입력값변경(e.target.value); console.log(입력값)}}/>
      <button onClick={()=>{
        let copy1 = [...글제목];
        let copy2 = [...따봉];
        copy1.unshift(입력값);
        글제목변경(copy1);
        copy2.unshift(0);
        따봉변경(copy2);
        // 글제목변경([입력값, ...글제목]);
        // 따봉변경([0, ...따봉]);
      }}>작성</button>

      {
        // 조건식 ? 참일 때 실행 될 코드 : 거짓일 때 실행될 코드 
        modal == true ? <Modal title={title} 글제목={글제목}/> : null
      }


      
    </div>
  );
}


function Modal(props){

  return(    
      <div className="modal">
        <h4>{props.글제목[props.title]}</h4>
        <p>날짜</p>
        <p>상세내용</p>
        <button>글 수정</button>
      </div>
  )
}

export default App;
