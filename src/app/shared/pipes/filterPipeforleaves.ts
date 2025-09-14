import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
    name: 'leavesFilter'
})
export class filterPipeLeaves implements PipeTransform {

    transform(items: any[], searchedTerm: string, status: string, department?: string) {

        if (!items) return [];
        console.log(status)
        return items.filter(it => {
            const matchesStatus = status !== 'All' ? it.status === status : true;
            const matchesDepartment = department !== 'All' ? it.staff_info.department === department : true;
            const matchesSearch = searchedTerm ? it.staff_info.name.toLowerCase().includes(searchedTerm.toLowerCase()) : true;
            return matchesStatus && matchesSearch && matchesDepartment;
        });

    }
}