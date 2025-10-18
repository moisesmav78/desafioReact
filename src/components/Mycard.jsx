import Card from 'react-bootstrap/Card';
import Boton from './Boton';
import Tags from './Tags';
const MyCard = ({ image, title, colorButton, textButton, tagText, tagColor }) => {
    return (
        <>
            <Card style={{ width: "18rem" }}>
                <Card.Img variant="top" src={image} />
                <Card.Body>
                    <Card.Title>{title}</Card.Title>

                    <Tags text={tagText} color={tagColor}></Tags>

                    <Boton colorButton={colorButton} textButton={textButton} />
                </Card.Body>
            </Card>
        </>
    );
};
export default MyCard;