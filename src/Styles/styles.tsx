import styled from "styled-components"

const StyledMovieDisplayer = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); /* responsive */
    gap: 1rem;
    `;

export const StyledMovieCard = styled.div`
    width: 200px;   
    height: 300px;
    border: 1px solid #ccc;
    border-radius: 10px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    justify-content: space-around;
    background: #f9f9f9;
`;

export const StyledMovieModal = styled.div`
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background-color: #fefefe;
    border: 2px solid #000;
`;

export  default StyledMovieDisplayer;