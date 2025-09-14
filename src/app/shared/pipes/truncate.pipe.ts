import { Pipe } from "@angular/core";

@Pipe({
    name: 'truncate'
}) export class TruncatePipe {
    transform(value: string, limit: number) {
        if (value.length > limit) {
            return value.substring(0, limit) + '...';
        } else {
            return value;
        }
    }
}