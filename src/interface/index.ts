export interface Userdata{
 username:string;
        email:string;
        address:string;
        password:string;
}
export interface FormList{
       label:string;
        type:string;
        name:keyof Userdata;
        id:string;
}
