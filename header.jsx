import { useNavigate } from "react-router";
import "./header.css";

export default function Header() {
  const navi = useNavigate();
  return (
    <header>
      <nav>
        <ul>
          <li>
            <a onClick={() => navi("/")}>HOME</a>
          </li>
          <li>
            <a onClick={() => navi("/study")}>Study</a>
          </li>
          <li>
            <a onClick={() => navi("/humans")}>회원목록조회</a>
          </li>
          <li>
            <a onClick={() => navi("/human")}>회원상세조회</a>
          </li>
          <li>
            <a onClick={() => navi("/create")}>회원추가</a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
