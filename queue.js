
// Array 

class Queue {
    constructor(){
        this.items = [];
    }


    enqueue(value){
        this.items.push(value)

    }

    dequeue(){
if(this.isEmpty()){
    return undefined;

}
return this.items.shift();
    }

    peek(){
        if (this.isEmpty()){
            return undefined;

        }
        return this.items[0]
        
    }

    
    isEmpty(){
return this.items.length === 0
    }


    print(){
        console.log("start", this.items.join(" --> ", "ënd"), "end")
    }


}


const queue = new Queue();
// console.log(stack.peek());
// console.log(stack.isEmpty());



queue.enqueue(30);
queue.enqueue(40);
queue.enqueue(50);

// console.log(queue.peek())
queue.print();

queue.dequeue()
queue.print()

// console.log(stack.peek());
// console.log(stack.pop());
// console.log(stack.pop());
// console.log(stack.pop());
// console.log(stack.pop());
