import { Text } from "react-native"

export default class Range {
    constructor() {
        this.content = ""
        this.startContainer = {}
        this.endContainer ={}
        this.startOffset = 0
        this.endOffset = 0
    }

    setContent = (txt) => {
        this.content = txt
    }

    setStartContainer = (node) => {
        this.startContainer = node
    }

    setEndContainer = (node) => {
        this.endContainer = node
    }

    setStart = (txt, offset) => {
        this.startOffset = offset
        this.content = txt
    }

    setEnd = (txt, offset) => {
        this.endOffset = offset
        this.content = txt
    }

    surroundContent = () => {
        return <Text>{content}</Text>
    }
}