//% color="#0078D7" icon="\uf1e6" block="UART"
namespace customUart {
    /**
     * Inicjalizuje komunikację UART na wybranych pinach
     */
    //% weight=100
    //% block="ustaw UART TX %tx RX %rx prędkość %baud"
    //% tx.defl=SerialPin.P0 rx.defl=SerialPin.P1 baud.defl=BaudRate.BaudRate115200
    export function initUart(tx: SerialPin, rx: SerialPin, baud: BaudRate): void {
        serial.redirect(tx, rx, baud)
    }

    /**
     * Uruchamia kod, gdy przez UART nadejdzie nowa linia tekstu i przekazuje ją jako zmienną
     */
    //% weight=90
    //% block="gdy odebrano linię UART $line"
    //% draggableParameters="reporter"
    export function onLineReceived(handler: (line: string) => void): void {
        serial.onDataReceived(serial.delimiters(Delimiters.NewLine), () => {
            const received = serial.readUntil(serial.delimiters(Delimiters.NewLine)).trim()
            if (received.length > 0) {
                handler(received)
            }
        })
    }

    /**
     * Wysyła tekst zakończony nową linią (\r\n)
     */
    //% weight=80
    //% block="wyślij linię UART %text"
    export function sendLine(text: string): void {
        serial.writeLine(text)
    }

    /**
     * Odczytuje linię do znaku nowej linii i usuwa zbędne białe znaki
     */
    //% weight=70
    //% block="odczytaj linię UART"
    export function readLine(): string {
        return serial.readUntil(serial.delimiters(Delimiters.NewLine)).trim()
    }
}
