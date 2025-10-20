class Statistics {
    constructor(arr) {
        this.arr = arr
    }

    count() {
        return this.arr.length
    }

    sum() {
        return this.arr.reduce((prev, act) => prev + act, 0)
    }

    min() {
        return Math.min(...this.arr)
    }

    max() {
        return Math.max(...this.arr)
    }

    range() {
        return this.max() - this.min()
    }

    mean() {
        return this.sum() / this.count()
    }

    median() {
        const orderedArr = [...this.arr]
        //sort the array
        orderedArr.sort((a, b) => a - b)

        //declare median variable
        let median;

        //if else block to check for even or odd
        if(orderedArr.length%2 != 0)
        {
            let middleIndex = Math.floor(orderedArr.length/2)
            median = orderedArr[middleIndex]
        }
        else
        {
            let middleIndex = Math.floor(orderedArr.length/2)
            median = (orderedArr[middleIndex] + orderedArr[middleIndex - 1])/2
        }
        return median
    }

    mode() {
        let numberOfOccurrences = {}
        this.arr.forEach((number) => {
            if (Object.keys(numberOfOccurrences).includes(String(number)))
            {
                numberOfOccurrences[number] += 1
            }
            else 
            {
                numberOfOccurrences[number] = 1
            }
        })

        // Find the max count
        let maxCount = 0;
        const result = {
            mode: null,
            count: null
        };
        for (const [num, count] of Object.entries(numberOfOccurrences)) {
            if (count > maxCount) {
                maxCount = count;
                result.mode = Number(num)
                result.count = count;
            }
        }
        return result
    }

    var() {
        let variance = 0
        this.arr.forEach((value) => {
            variance += (value - this.mean()) ** 2
        })
        return variance / this.count()
    }

    std() {
        return Math.sqrt(this.var());
    }
}

const statistics = new Statistics([31, 26, 34, 37, 27, 26, 32, 32, 26, 27, 27, 24, 32, 33, 27, 25, 26, 38, 37, 31, 34, 24, 33, 29, 26])
console.log('Count:', statistics.count()) // 25
console.log('Sum: ', statistics.sum()) // 744
console.log('Min: ', statistics.min()) // 24
console.log('Max: ', statistics.max()) // 38
console.log('Range: ', statistics.range()) // 14
console.log('Mean: ', statistics.mean()) // 30
console.log('Median: ',statistics.median()) // 29
console.log('Mode: ', statistics.mode()) // {'mode': 26, 'count': 5}
console.log('Variance: ',statistics.var()) // 17.5
console.log('Standard Deviation: ', statistics.std()) // 4.2
