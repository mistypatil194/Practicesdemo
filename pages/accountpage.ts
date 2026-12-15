import { expect } from "@playwright/test";

export class HomePage
{

    linkNewlead = "//a[text()='New Lead']";


    page: any;

    constructor(page: any) {
        this.page = page;
    }}