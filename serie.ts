export class Serie {
    id: number;
    title: string;
    channel: string;
    seasons: number;
    description: string;
    linkedTo: string;
    img: string;

    constructor(id: number, title: string, channel: string, seasons: number, description: string, linkedTo: string, img: string) {
        this.id = id;
        this.title = title;
        this.channel = channel;
        this.seasons = seasons;
        this.description = description;
        this.linkedTo = linkedTo;
        this.img = img;
    }
}