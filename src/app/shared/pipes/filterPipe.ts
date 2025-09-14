import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
    name: 'filter'
})
export class FilterPipe implements PipeTransform {

    transform(items: any[], searchedTerm: string, propName: string) {

        if (!items) return [];

        return items.filter(it => {
            if (searchedTerm) {

                return it.department === propName && it.name.toLowerCase().includes(searchedTerm.toLowerCase());
            }
            return it.department === propName;
        });

    }

}